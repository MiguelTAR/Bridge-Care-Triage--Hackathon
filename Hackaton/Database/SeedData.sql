CREATE TABLE BloodPressureReadings
(
    Id INTEGER PRIMARY KEY AUTOINCREMENT,

    PatientId INTEGER NOT NULL,

    ReadingDate TEXT NOT NULL,

    Systolic INTEGER NOT NULL,
    Diastolic INTEGER NOT NULL,

    Pulse INTEGER NOT NULL,

    MAP INTEGER NOT NULL,

    FOREIGN KEY (PatientId)
        REFERENCES Patients(Id)
);

