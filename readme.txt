backend setup

1. install postgreSQL
2. open terminal in vs code
3. go to the folder path of backend then type node server.js
4. it should show the "PostgreSQL database connected successfully"
5. done

frontend setup

1. open terminal in vs code
2. go to folder path of frontend then type npm start
3. it should show the ui with your prefer browser.
4. choose asnwer by clicking the button after choosing aswers click submit
5. done

reminder in installing postgres
- you must remember your password you need it for viewing data

view data in cmd
1. type "psql -U postgres -d survey_db"
- it should show the password for user postgres
2. type your password the one you input when installing the postgres
- it should show the survey_db#, when it shows your inside of the table
3. type "\dt" to show tables
- it should show the list of tables under the survey_db
4. type "select * from surveys limit 10;"
- it will show the data





