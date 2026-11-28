#include "Database.h"

Database::Database()
{
    db = nullptr;
}

Database::~Database()
{
    Close();
}

bool Database::Open(const std::string& file)
{
    return sqlite3_open(file.c_str(), &db) == SQLITE_OK;
}

void Database::Close()
{
    if (db)
    {
        sqlite3_close(db);
        db = nullptr;
    }
}

sqlite3* Database::GetConnection()
{
    return db;
}