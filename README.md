# job-recommendation-system
A web-based system that recommends jobs to job seekers by comparing their skills with the skills each job requires. Recruiters post vacancies; job seekers search, get ranked recommendations and apply.
Project prototype – Software Engineering Laboratory
B. Sahithi (2025DAMBT10145) · B. Jaswanthi (2025DAMBT10142) · A. Lilly Grace (2025DAMBT10110) · B. Joshitha (2025DAMBT10152)
B.Tech CSE (AI & ML), Vasireddy Venkatadri International Technological University · Supervisor: Dr. T. Kameswararao
---
Features
Module	What it does	Code
1. Registration & Login	Register as Job Seeker / Recruiter, secure login, role-based access	`RegisterServlet`, `LoginServlet`, `PasswordUtil`
2. Profile	Education, experience and skills stored with the account	`UserDAO`, `users` table
3. Job Management	Recruiters post and delete vacancies	`JobServlet`, `JobDAO`
4. Recommendation	Skill matching, score, ranking, missing skills	`RecommendationService`
5. Search & Apply	Keyword/location search, apply once per job, view status	`JobServlet`, `ApplyServlet`, `ApplicationDAO`
6. Admin	Table design supports it (`ADMIN` role); admin screens are not built in this prototype	–
How recommendation works
```
score = (required skills the user has ÷ total required skills) × 100
score ≥ 60  → "Recommended"      score < 60 → "Low match"
```
User skills	Required job skills	Result
Java, SQL, HTML	Java, SQL	100% – Recommended
Python, HTML	Java, SQL	0% – Low match
Java, CSS, SQL	Java, SQL	100% – Recommended
Skills are compared case-insensitively. Jobs are returned best-first, each with the list of skills the user is missing.
Technology stack
HTML · CSS · JavaScript · Java 17 · JDBC · MySQL 8 · Apache Tomcat 10.1 · Maven
Project structure
```
job-recommendation-system/
├── pom.xml
├── database/
│   ├── schema.sql              tables: users, jobs, applications
│   └── sample_data.sql         demo recruiter + 5 sample jobs
└── src/
    ├── main/java/com/jobrec/
    │   ├── model/              User, Job
    │   ├── util/               DBConnection, PasswordUtil, Json
    │   ├── dao/                UserDAO, JobDAO, ApplicationDAO
    │   ├── service/            RecommendationService   <- matching algorithm
    │   └── servlet/            Register, Login, Job, Recommend, Apply
    ├── main/webapp/            index.html, css/style.css, js/app.js
    └── test/java/.../RecommendationDemo.java
```
Prerequisites
JDK 17 or newer
Apache Maven 3.8+
MySQL 8
Apache Tomcat 10.1 (uses `jakarta.servlet`; Tomcat 9 will not work)
Setup and run
1. Create the database
```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/sample_data.sql
```
2. Set database credentials (defaults: user `root`, empty password, `localhost:3306`)
```bash
# Linux / macOS
export JOBREC_DB_USER=root
export JOBREC_DB_PASS=your_password
# Windows (PowerShell)
$env:JOBREC_DB_USER="root"; $env:JOBREC_DB_PASS="your_password"
```
Set these in the environment of the process that starts Tomcat. Optionally override the whole URL with `JOBREC_DB_URL`.
3. Build the WAR
```bash
mvn clean package
```
This produces `target/jobrec.war`.
4. Deploy
Copy `target/jobrec.war` into Tomcat's `webapps/` folder and start Tomcat (`bin/startup.sh` or `bin/startup.bat`).
5. Open http://localhost:8080/jobrec/
6. Try it
Register a Recruiter, log in, and post a job requiring `Java, SQL`.
Log out. Register a Job Seeker with skills `Java, SQL, HTML`.
Log in, click Recommend for me, then Apply.
Run the logic tests (no database or Tomcat needed)
```bash
mkdir out
javac -d out src/main/java/com/jobrec/{model,util,service}/*.java \
      src/test/java/com/jobrec/service/RecommendationDemo.java
java -cp out com.jobrec.service.RecommendationDemo
```
Expected last line: `ALL CHECKS PASSED`. This checks the recommendation table above, ranking (TC05) and password verification (TC02, TC03).
API reference
Method & URL	Purpose	Access
`POST /api/register`	Create account	public
`POST /api/login` / `DELETE /api/login`	Log in / log out	public
`GET /api/jobs?q=&location=`	Search jobs	public
`POST /api/jobs`	Post a job	recruiter
`DELETE /api/jobs?id=`	Delete own job	recruiter
`GET /api/recommendations`	Ranked jobs for me	logged in
`POST /api/apply` (`jobId`)	Apply for a job	logged in
`GET /api/apply`	My application status	logged in
Security measures
Passwords hashed with PBKDF2-HMAC-SHA256 (120,000 iterations, random salt); never stored in plain text.
All SQL uses `PreparedStatement` (prevents SQL injection).
Session id regenerated on login; identical error for unknown user and wrong password.
Output escaped in the browser (prevents XSS); admins cannot self-register.
Database credentials come from environment variables, not source code.
Mapping to test cases in the report
Test case	Covered by
TC01 Registration	`RegisterServlet`
TC02 / TC03 Login	`LoginServlet`, `PasswordUtil` (automated in `RecommendationDemo`)
TC04 Job search	`JobServlet` GET, `JobDAO.search`
TC05 Recommendation	`RecommendationService` (automated)
TC06 Apply	`ApplyServlet`, `ApplicationDAO.apply`
TC07 Post job	`JobServlet` POST
TC08 Profile update	`UserDAO.updateProfile` (data layer only; no screen yet)
Current limitations / future work
Resume upload, admin dashboard screens, recruiter view of applications and a profile-edit screen are designed in the tables but not yet built.
Matching is exact keyword matching, so "JS" and "JavaScript" are different skills. AI-based resume analysis is listed as a future enhancement in the report.
Add HTTPS and login rate limiting before any real-world use.
