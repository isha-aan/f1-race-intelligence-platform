import csv
import json
import re
from pathlib import Path
from statistics import mean, variance

RAW_PATH = Path('data/raw/season-2025-raw.json')
OUT_DIR = Path('data')
PUBLIC_DIR = Path('public/data')
PUBLIC_DIR.mkdir(parents=True, exist_ok=True)

POINTS_MAPPING = {1: 25, 2: 18, 3: 15, 4: 12, 5: 10, 6: 8, 7: 6, 8: 4, 9: 2, 10: 1}


def slugify(value: str) -> str:
    text = re.sub(r"[^\w\s-]", '', str(value))
    text = text.strip().lower()
    text = re.sub(r"[\s]+", '-', text)
    return text


def parse_time(value):
    if value is None:
        return ''
    try:
        import pandas as pd
        if pd.isna(value):
            return ''
    except ImportError:
        pass
    if isinstance(value, str):
        return value
    if hasattr(value, 'total_seconds'):
        total_seconds = value.total_seconds()
        minutes = int(total_seconds // 60)
        seconds = total_seconds - minutes * 60
        return f'{minutes}:{seconds:06.3f}'
    return str(value)


def safe_int(value, default=0):
    if value is None:
        return default
    try:
        import pandas as pd
        if pd.isna(value):
            return default
    except ImportError:
        pass
    try:
        return int(value)
    except (ValueError, TypeError):
        return default


def safe_float(value, default=0.0):
    if value is None:
        return default
    try:
        import pandas as pd
        if pd.isna(value):
            return default
    except ImportError:
        pass
    try:
        return float(value)
    except (ValueError, TypeError):
        return default


def safe_str(value, default=''):
    if value is None:
        return default
    try:
        import pandas as pd
        if pd.isna(value):
            return default
    except ImportError:
        pass
    return str(value)


def build_dataset(raw_data: dict) -> dict:
    drivers = {}
    teams = {}
    races = []
    qualifying_results = []
    race_results = []
    pit_stops = []

    for event in raw_data.get('events', []):
        races.append(
            {
                'raceId': event.get('raceId', ''),
                'round': int(event.get('round', 0) or 0),
                'name': event.get('name', 'Unknown'),
                'circuit': event.get('circuit', 'Unknown'),
                'location': event.get('location', 'Unknown'),
                'date': event.get('date', ''),
                'lengthKm': float(event.get('lengthKm', 0.0) or 0.0),
                'averageSpeed': float(event.get('averageSpeed', 0.0) or 0.0),
                'weather': event.get('weather', 'Unknown'),
            }
        )

    def add_driver_and_team(row: dict):
        driver_id = row.get('DriverId') or row.get('DriverNumber') or row.get('BroadcastName') or row.get('Driver') or 'unknown'
        driver_id = str(driver_id)
        team_name = row.get('TeamName') or row.get('Constructor') or 'unknown'
        team_id = slugify(row.get('TeamId') or team_name)
        driver_name = row.get('FullName') or row.get('BroadcastName') or row.get('Driver') or 'Unknown'

        drivers[driver_id] = {
            'driverId': driver_id,
            'name': driver_name,
            'teamId': team_id,
            'number': int(row.get('DriverNumber') or row.get('Number') or 0),
            'nationality': row.get('CountryCode') or row.get('Nationality') or 'Unknown',
        }
        teams[team_id] = {
            'teamId': team_id,
            'name': team_name,
            'abbreviation': (row.get('TeamId') or team_name or 'UNK')[:3].upper(),
            'color': '#e10600',
        }

        return driver_id, team_id

    for row in raw_data.get('qualifying', []):
        driver_id, team_id = add_driver_and_team(row)
        qualifying_results.append(
            {
                'raceId': row.get('raceId', ''),
                'driverId': driver_id,
                'position': safe_int(row.get('Position') or 0),
                'time': parse_time(row.get('Time')),
            }
        )

    for row in raw_data.get('raceResults', []):
        driver_id, team_id = add_driver_and_team(row)
        start_position = safe_int(row.get('GridPosition') or row.get('Grid') or 0)
        finish_position = safe_int(row.get('Position') or 0)
        race_results.append(
            {
                'raceId': row.get('raceId', ''),
                'driverId': driver_id,
                'startPosition': start_position,
                'finishPosition': finish_position,
                'points': safe_float(row.get('Points') or POINTS_MAPPING.get(finish_position, 0)),
                'lapsCompleted': safe_int(row.get('Laps') or 0),
                'status': row.get('Status') or 'Unknown',
                'fastestLapTime': parse_time(row.get('FastestLapTime')),
                'tireStrategy': row.get('Compound') or 'Unknown',
                'overtakes': safe_int(row.get('PositionsGained') or max(start_position - finish_position, 0)),
            }
        )

    for row in raw_data.get('pitStops', []):
        pit_stops.append(
            {
                'raceId': row.get('raceId', ''),
                'driverId': str(row.get('driverId') or row.get('DriverId') or row.get('Driver') or row.get('DriverNumber') or 'unknown'),
                'lap': int(row.get('lap') or row.get('Lap') or 0),
                'duration': float(row.get('duration') or row.get('Duration') or 0.0),
                'compound': row.get('compound') or row.get('Compound') or 'Unknown',
            }
        )

    return {
        'drivers': list(drivers.values()),
        'teams': list(teams.values()),
        'races': races,
        'qualifyingResults': qualifying_results,
        'raceResults': race_results,
        'pitStops': pit_stops,
    }


def save_csv(dataset: dict) -> None:
    rows = []
    for result in dataset['raceResults']:
        driver = next((d for d in dataset['drivers'] if d['driverId'] == result['driverId']), {})
        team = next((t for t in dataset['teams'] if t['teamId'] == driver.get('teamId')), {})
        race = next((r for r in dataset['races'] if r['raceId'] == result['raceId']), {})
        rows.append(
            {
                'raceId': result['raceId'],
                'round': race.get('round', ''),
                'raceName': race.get('name', ''),
                'driver': driver.get('name', ''),
                'team': team.get('name', ''),
                'startPosition': result['startPosition'],
                'finishPosition': result['finishPosition'],
                'points': result['points'],
                'status': result['status'],
                'tireStrategy': result['tireStrategy'],
                'overtakes': result['overtakes'],
            }
        )

    if rows:
        csv_path = OUT_DIR / 'season-data.csv'
        with csv_path.open('w', encoding='utf-8', newline='') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=list(rows[0].keys()))
            writer.writeheader()
            writer.writerows(rows)
        print(f'CSV dataset exported to {csv_path}')
    else:
        print('No race result rows available to export as CSV.')


def main() -> None:
    if not RAW_PATH.exists():
        raise FileNotFoundError(f'Raw data file not found: {RAW_PATH}')

    with RAW_PATH.open('r', encoding='utf-8') as raw_file:
        raw_data = json.load(raw_file)

    dataset = build_dataset(raw_data)
    out_json = OUT_DIR / 'season-data.json'
    with out_json.open('w', encoding='utf-8') as json_file:
        json.dump(dataset, json_file, indent=2)

    public_json = PUBLIC_DIR / 'season-data.json'
    with public_json.open('w', encoding='utf-8') as public_file:
        json.dump(dataset, public_file, indent=2)

    save_csv(dataset)
    print(f'Final JSON dataset exported to {out_json} and {public_json}')


if __name__ == '__main__':
    main()
