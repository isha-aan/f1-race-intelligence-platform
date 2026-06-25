import fastf1
from fastf1 import Cache

Cache.enable_cache('data/fastf1-cache')

year = 2025
schedule = fastf1.get_event_schedule(year)
real_races = schedule[schedule.RoundNumber != 0]
print('race rounds count:', len(real_races))
print('first races:', real_races[['RoundNumber', 'EventName', 'EventDate']].head().to_dict(orient='records'))

first_round = int(real_races.iloc[0].RoundNumber)
print('inspecting round', first_round)

qual = fastf1.get_session(year, first_round, 'Q')
qual.load(laps=False, telemetry=False, weather=False, messages=False)
print('qualifying result columns:', list(qual.results.columns))
print('qualifying sample row:', qual.results.iloc[0].to_dict())

race = fastf1.get_session(year, first_round, 'R')
race.load(laps=True, telemetry=False, weather=False, messages=False)
print('race result columns:', list(race.results.columns))
print('race sample row:', race.results.iloc[0].to_dict())
print('race laps columns:', list(race.laps.columns) if race.laps is not None else [])
print('race lap sample:', race.laps.iloc[0].to_dict() if race.laps is not None and not race.laps.empty else {})

pit_laps = race.laps[race.laps['PitInTime'].notna()] if race.laps is not None else None
print('pit lap count:', len(pit_laps) if pit_laps is not None else 0)
if pit_laps is not None and not pit_laps.empty:
    print('pit lap sample:', pit_laps.iloc[0].to_dict())
