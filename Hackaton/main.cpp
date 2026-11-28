#define CROW_MAIN

#include "Database/Database.h"
#include <sqlite3.h>
#include "crow_all.h"
#include <iostream>
#include <string>
#include <fstream>
#include <sstream>
#include <iomanip>

using namespace std;
using namespace crow;



int main()
{
	Database database;

	if (!database.Open("database/bridgcare.db"))
	{
		std::cout << "Failed to open database\n";
		return -1;
	}


	crow::SimpleApp app;

    // default route
	CROW_ROUTE(app, "/")
		([](const request &req, response &res)
			{ 
				ifstream in("public/index.html", ifstream::in);
				if (in)
				{
					ostringstream contents;
					contents << in.rdbuf();
					in.close();
					res.write(contents.str());
				}
				else
				{
                    res.code = 404;
					res.write("Not Found");
				}
				res.end();
			});

		app.bindaddr("0.0.0.0").port(23500).multithreaded().run();

	return 0;
}