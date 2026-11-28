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

