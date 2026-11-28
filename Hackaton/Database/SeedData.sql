-- =========================================
-- Patients
-- =========================================

INSERT INTO Patients
(
    MRN,
    FirstName,
    LastName,
    Age,
    DeliveryType,
    Phone,
    BaselineSystolic,
    BaselineDiastolic
)
VALUES
(
    '482910',
    'Maya',
    'Lin',
    29,
    'SVD',
    '519-555-0194',
    118,
    76
);

INSERT INTO Patients
(
    MRN,
    FirstName,
    LastName,
    Age,
    DeliveryType,
    Phone,
    BaselineSystolic,
    BaselineDiastolic
)
VALUES
(
    '483026',
    'Elena',
    'Rostova',
    33,
    'C-Section',
    '519-555-0128',
    116,
    74
);



-- =========================================
-- Maya Lin Readings
-- =========================================

INSERT INTO BloodPressureReadings
(
    PatientId,
    PostpartumDay,
    ReadingDate,
    Systolic,
    Diastolic,
    Pulse,
    MAP
)
VALUES
(1,1,'2026-11-24',118,76,72,90);

INSERT INTO BloodPressureReadings
(
    PatientId,
    PostpartumDay,
    ReadingDate,
    Systolic,
    Diastolic,
    Pulse,
    MAP
)
VALUES
(1,2,'2026-11-25',122,78,74,93);

INSERT INTO BloodPressureReadings
(
    PatientId,
    PostpartumDay,
    ReadingDate,
    Systolic,
    Diastolic,
    Pulse,
    MAP
)
VALUES
(1,3,'2026-11-26',132,84,82,100);

INSERT INTO BloodPressureReadings
(
    PatientId,
    PostpartumDay,
    ReadingDate,
    Systolic,
    Diastolic,
    Pulse,
    MAP
)
VALUES
(1,4,'2026-11-27',148,94,88,112);



-- =========================================
-- Elena Rostova Readings
-- =========================================

INSERT INTO BloodPressureReadings
(
    PatientId,
    PostpartumDay,
    ReadingDate,
    Systolic,
    Diastolic,
    Pulse,
    MAP
)
VALUES
(2,3,'2026-11-23',116,74,70,88);

INSERT INTO BloodPressureReadings
(
    PatientId,
    PostpartumDay,
    ReadingDate,
    Systolic,
    Diastolic,
    Pulse,
    MAP
)
VALUES
(2,4,'2026-11-24',124,78,72,93);

INSERT INTO BloodPressureReadings
(
    PatientId,
    PostpartumDay,
    ReadingDate,
    Systolic,
    Diastolic,
    Pulse,
    MAP
)
VALUES
(2,5,'2026-11-25',133,82,78,99);

INSERT INTO BloodPressureReadings
(
    PatientId,
    PostpartumDay,
    ReadingDate,
    Systolic,
    Diastolic,
    Pulse,
    MAP
)
VALUES
(2,6,'2026-11-26',141,88,82,105);

-- =========================================
-- Symptoms
-- =========================================

INSERT INTO Symptoms
(
    PatientId,
    ReadingId,
    Headache,
    VisionChanges,
    RUQPain,
    ShortnessOfBreath,
    Swelling
)
VALUES
(
    1,
    4,
    1,
    0,
    0,
    0,
    0
);

INSERT INTO Symptoms
(
    PatientId,
    ReadingId,
    Headache,
    VisionChanges,
    RUQPain,
    ShortnessOfBreath,
    Swelling
)
VALUES
(
    2,
    8,
    0,
    0,
    0,
    0,
    0
);



-- =========================================
-- Signals
-- =========================================

INSERT INTO Signals
(
    PatientId,
    Severity,
    RuleTriggered,
    IsResolved
)
VALUES
(
    1,
    'Urgent',
    'RULE_HTN_AMBER_02',
    0
);

INSERT INTO Signals
(
    PatientId,
    Severity,
    RuleTriggered,
    IsResolved
)
VALUES
(
    2,
    'Urgent',
    'RULE_BP_TREND_01',
    0
);


-- =========================================
-- Audit Logs
-- =========================================

INSERT INTO AuditLogs
(
    PatientId,
    Action,
    PerformedBy,
    Notes
)
VALUES
(
    1,
    'Signal Created',
    'System',
    'Postpartum hypertension threshold exceeded'
);