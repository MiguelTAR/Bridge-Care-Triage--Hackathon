-- =========================================
-- Patients
-- =========================================

CREATE TABLE IF NOT EXISTS Patients
(
    Id INTEGER PRIMARY KEY AUTOINCREMENT,

    MRN TEXT NOT NULL UNIQUE,

    FirstName TEXT NOT NULL,
    LastName TEXT NOT NULL,

    Age INTEGER,

    DeliveryType TEXT,

    Phone TEXT,

    BaselineSystolic INTEGER,
    BaselineDiastolic INTEGER,

    CreatedAt TEXT DEFAULT CURRENT_TIMESTAMP
);



-- =========================================
-- BloodPressureReadings
-- =========================================

CREATE TABLE IF NOT EXISTS BloodPressureReadings
(
    Id INTEGER PRIMARY KEY AUTOINCREMENT,

    PatientId INTEGER NOT NULL,

    PostpartumDay INTEGER,

    ReadingDate TEXT NOT NULL,

    Systolic INTEGER NOT NULL,
    Diastolic INTEGER NOT NULL,

    Pulse INTEGER NOT NULL,

    MAP INTEGER NOT NULL,

    FOREIGN KEY (PatientId)
        REFERENCES Patients(Id)
);



-- =========================================
-- Symptoms
-- =========================================

CREATE TABLE IF NOT EXISTS Symptoms
(
    Id INTEGER PRIMARY KEY AUTOINCREMENT,

    PatientId INTEGER NOT NULL,

    ReadingId INTEGER NOT NULL,

    Headache INTEGER DEFAULT 0,
    VisionChanges INTEGER DEFAULT 0,
    RUQPain INTEGER DEFAULT 0,
    ShortnessOfBreath INTEGER DEFAULT 0,
    Swelling INTEGER DEFAULT 0,

    FOREIGN KEY (PatientId)
        REFERENCES Patients(Id),

    FOREIGN KEY (ReadingId)
        REFERENCES BloodPressureReadings(Id)
);



-- =========================================
-- Signals
-- =========================================

CREATE TABLE IF NOT EXISTS Signals
(
    Id INTEGER PRIMARY KEY AUTOINCREMENT,

    PatientId INTEGER NOT NULL,

    Severity TEXT NOT NULL,

    RuleTriggered TEXT,

    IsResolved INTEGER DEFAULT 0,

    CreatedAt TEXT DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (PatientId)
        REFERENCES Patients(Id)
);



-- =========================================
-- AuditLogs
-- =========================================

CREATE TABLE IF NOT EXISTS AuditLogs
(
    Id INTEGER PRIMARY KEY AUTOINCREMENT,

    PatientId INTEGER,

    Action TEXT NOT NULL,

    PerformedBy TEXT NOT NULL,

    Notes TEXT,

    Timestamp TEXT DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (PatientId)
        REFERENCES Patients(Id)
);