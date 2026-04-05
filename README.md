# 🚨 Smart192 — Emergency Dispatch System

## Setup (2 minutes)

```bash
# 1. Install dependencies
npm install

# 2. Start the server
node server.js

# 3. Open in browser
http://localhost:3000
```

## Login Credentials

| Username   | Password | Redirects to        |
|------------|----------|---------------------|
| commander  | 1234     | Command Center      |
| hospital   | 1234     | Hospital ER Dashboard|
| driver     | 1234     | Ambulance Terminal  |

## Real-Time Flow

```
COMMANDER deploys ambulance
    │
    ├─► DRIVER receives mission automatically on tablet
    │       └─ Taps "Arrived at Patient"
    │               │
    │               ├─► COMMANDER: card marked "Patient Secured"
    │               └─► HOSPITAL: pre-alert card appears with ETA
    │
    └─► DRIVER taps "Arrived at Hospital"
            │
            ├─► COMMANDER: mission removed, KPI increments
            └─► HOSPITAL: inbound card removed

HOSPITAL admits patients (bed capacity rises)
    └─► If ≥90% full → COMMANDER receives automatic alert banner
```

## Socket Events

| Event                       | Direction            | Payload                        |
|-----------------------------|----------------------|--------------------------------|
| `commander:deploy`          | Commander → Server   | address, age, gender, unit, color |
| `driver:new_mission`        | Server → Driver      | full mission object            |
| `driver:arrived_patient`    | Driver → Server      | missionId                      |
| `driver:arrived_hospital`   | Driver → Server      | missionId                      |
| `hospital:update_beds`      | Hospital → Server    | change (+1 / -1)               |
| `commander:patient_secured` | Server → Commander   | missionId, color               |
| `commander:mission_complete`| Server → Commander   | missionId                      |
| `commander:hospital_alert`  | Server → Commander   | message, level                 |
| `state:full`                | Server → All         | complete state object          |
# humanovator
# humanovator
