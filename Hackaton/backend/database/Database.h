#pragma once

#include <sqlite3.h>
#include <string>

class Database
{
public:
    Database();
    ~Database();

    bool Open(const std::string& file);
    void Close();

    sqlite3* GetConnection();

private:
    sqlite3* db;
};