import argparse
import json
import re
from pathlib import Path

import pandas as pd
import fastf1
from fastf1 import Cache

Cache.enable_cache('data/fastf1-cache')

RAW_DIR = Path('data/raw')
RAW_DIR.mkdir(parents=True, exist_ok=True)


def slugify(value: str) -> str:
    text = re.sub(r"[^\w\s-]", '', str(value))
    text = text.strip().lower()
    text = re.sub(r"[\s]+", '-', text)
    return text


def as_race_result_record(row: dict, race_id: str) -> dict:
    return {
        'raceId': race_id,
        'DriverId': row.get('DriverId') or row.get('DriverNumber') or row.get('BroadcastName'),
        'DriverNumber': row.get('DriverNumber'),
        'FullName': row.get('FullName') or row.get('BroadcastName') or row.get('Driver'),
        'BroadcastName': row.get('BroadcastName'),
        'Abbreviation': row.get('Abbreviation'),
        'TeamId': row.get('TeamId') or slugify(row.get('TeamName') or row.get('Constructor') or 'unknown'),
        'TeamName': row.get('TeamName') or row.get('Constructor'),
        'Position': row.get('Position'),
        'ClassifiedPosition': row.get('ClassifiedPosition'),
        'GridPosition': row.get('GridPosition') or row.get('Grid'),
        'Points': row.get('Points'),
        'Laps': row.get('Laps'),
        'Status': row.get('Status'),
        'FastestLapTime': row.get('FastestLapTime'),
        'Compound': row.get('Compound'),
        'Time': row.get('Time'),
        'Q1': row.get('Q1'),
        'Q2': row.get('Q2'),
        'Q3': row.get('Q3'),
    }


def session_results_as_dict(session, race_id: str) -> list[dict]:
    if session.results is None:
        return []
    return [as_race_result_record(row, race_id) for row in session.results.reset_index().to_dict(orient='records')]


def extract_pit_stops(session, race_id: str) -> list[dict]:
    if session.laps is None or session.laps.empty:
        return []

    laps = session.laps.reset_index()
    pit_rows = laps[laps['PitInTime'].notna() | laps['PitOutTime'].notna()].copy()
    if pit_rows.empty:
        return []

    stop_list = []
    results_records = []
    if getattr(session, 'results', None) is not None:
        results_records = session.results.reset_index().to_dict(orient='records')

    driver_map = {
        str(int(row['DriverNumber'])): row.get('DriverId')
        for row in results_records
        if row.get('DriverNumber') is not None and row.get('DriverId')
    }

    for driver_number, group in pit_rows.groupby('DriverNumber'):
        group = group.sort_values(['LapNumber', 'Time'])
        latest_in = None
        for row in group.to_dict(orient='records'):
            has_pit_in = pd.notna(row.get('PitInTime'))
            has_pit_out = pd.notna(row.get('PitOutTime'))

            if has_pit_in:
                latest_in = row

            if has_pit_out and latest_in is not None:
                duration = None
                pit_in_time = latest_in.get('PitInTime')
                pit_out_time = row.get('PitOutTime')
                if pd.notna(pit_in_time) and pd.notna(pit_out_time):
                    duration = float((pit_out_time - pit_in_time).total_seconds())
                elif pd.notna(row.get('LapTime')):
                    duration = float(row.get('LapTime').total_seconds())

                stop_list.append({
                    'raceId': race_id,
                    'driverId': driver_map.get(str(driver_number), row.get('DriverId') or row.get('Driver')),
                    'lap': int(row.get('LapNumber') or 0),
                    'duration': float(duration or 0.0),
                    'compound': row.get('Compound'),
                    'stint': int(row.get('Stint') or 0),
                    'pitInTime': str(row.get('PitInTime')) if pd.notna(row.get('PitInTime')) else None,
                    'pitOutTime': str(row.get('PitOutTime')) if pd.notna(row.get('PitOutTime')) else None,
                })
                latest_in = None

    return stop_list


def fetch_season(year: int, max_events: int = 0) -> dict:
    print(f'Fetching F1 season data for {year}...')
    schedule = fastf1.get_event_schedule(year)
    events = []
    qualifying = []
    sprint_qualifying = []
    race_results = []
    pit_stops = []
    lap_data = []

    real_races = schedule[schedule.RoundNumber != 0]
    if real_races.empty:
        raise RuntimeError(f'No real race rounds found for {year}.')
    if max_events > 0:
        real_races = real_races.head(max_events)

    for _, event in real_races.iterrows():
        round_number = int(event.RoundNumber)
        event_id = f"{year}-{round_number}-{slugify(event.EventName)}"
        print(f'Loading round {round_number}: {event.EventName}')

        for session_code in ['Q', 'SQ', 'R']:
            try:
                session = fastf1.get_session(year, round_number, session_code)
                session.load(laps=True, telemetry=False, weather=False, messages=False)
            except Exception as exc:
                print(f'Warning: could not load {session_code} for {event.EventName}: {exc}')
                continue

            if session_code == 'Q':
                qualifying.extend(session_results_as_dict(session, event_id))
            elif session_code == 'SQ':
                sprint_qualifying.extend(session_results_as_dict(session, event_id))
            elif session_code == 'R':
                race_results.extend(session_results_as_dict(session, event_id))
                pit_stops.extend(extract_pit_stops(session, event_id))
                if session.laps is not None and not session.laps.empty:
                    lap_data.extend(session.laps.reset_index().to_dict(orient='records'))

        circuit_name = 'Unknown Circuit'
        circuit_length = 0.0
        average_speed = 0.0
        try:
            race_session = fastf1.get_session(year, round_number, 'R')
            race_session.load(laps=True, telemetry=False, weather=False, messages=False)
            circuit_info = race_session.get_circuit_info()
            circuit_name = getattr(circuit_info, 'Name', circuit_name) or circuit_name
            circuit_length = float(getattr(circuit_info, 'Length', 0.0) or 0.0)
            winner = next((row for row in race_session.results.to_dict(orient='records') if row.get('Position') == 1), None)
            if winner and winner.get('Time') is not None and hasattr(winner.get('Time'), 'total_seconds') and circuit_length > 0:
                winner_time = winner['Time']
                total_hours = winner_time.total_seconds() / 3600.0
                average_speed = float((circuit_length * float(winner.get('Laps') or 0)) / total_hours) if total_hours > 0 else 0.0
        except Exception:
            pass

        events.append(
            {
                'raceId': event_id,
                'round': round_number,
                'name': event.EventName,
                'circuit': circuit_name,
                'location': f"{event.Location}, {event.Country}",
                'date': event.EventDate.date().isoformat() if hasattr(event.EventDate, 'date') else str(event.EventDate),
                'lengthKm': circuit_length,
                'averageSpeed': average_speed,
                'weather': 'Unknown',
            }
        )

    return {
        'events': events,
        'qualifying': qualifying,
        'sprintQualifying': sprint_qualifying,
        'raceResults': race_results,
        'pitStops': pit_stops,
        'laps': lap_data,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description='Fetch F1 raw season data using FastF1')
    parser.add_argument('--year', type=int, default=2025, help='Season year to fetch')
    parser.add_argument('--max-events', type=int, default=0, help='Limit to the first N real race events')
    args = parser.parse_args()

    season_data = fetch_season(args.year, args.max_events)
    output_path = RAW_DIR / f'season-{args.year}-raw.json'
    with output_path.open('w', encoding='utf-8') as file:
        json.dump(season_data, file, indent=2, default=str)

    print(f'Raw season data written to {output_path}')


if __name__ == '__main__':
    main()
