# job-recommendation-system
A web-based application that connects job seekers with suitable job opportunities by matching their skills, qualifications, experience and interests with the requirements of job postings.

Developed as a Software Engineering Laboratory project for the B.Tech (CSE – AI & ML) programme at Vasireddy Venkatadri International Technological University, Nambur, Guntur (2026–2027).

## Problem

Finding a suitable job is time-consuming. Candidates browse many websites, often apply for jobs that do not match their skills, and receive general rather than personalised results. This project recommends relevant jobs to each user based on their profile.

## Features

**Job seekers**
- Register, log in and manage a profile
- Add education, skills and experience, and upload a resume
- Search and filter jobs by location, company and role
- Get skill-based job recommendations
- Apply for jobs and view application status

**Recruiters**
- Register and log in
- Post, update and delete job vacancies
- View applications received

**Admin**
- Manage job seeker and recruiter accounts
- Monitor job postings and system activity

## How Recommendations Work

1. The user's skills and qualifications are collected from the profile.
2. They are compared with the skills required in each job posting.
3. Jobs whose requirements match are identified.
4. Matching jobs are displayed as recommendations.

| User skills      | Required job skills | Result      |
|------------------|---------------------|-------------|
| Java, SQL, HTML  | Java, SQL           | Recommended |
| Python, HTML     | Java, SQL           | Low match   |
| Java, CSS, SQL   | Java, SQL           | Recommended |

## Technologies Used

| Technology        | Purpose                                      |
|-------------------|----------------------------------------------|
| HTML              | Structure of web pages                       |
| CSS               | Styling and design                           |
| JavaScript        | Interactive features                         |
| Java              | Application logic and backend                |
| MySQL             | Storing users, jobs and applications         |
| JDBC              | Connecting Java with MySQL                   |
| Apache Tomcat     | Running the web application                  |
| VS Code / Eclipse | Writing and managing code                    |

## Project Files

| File         | Description                              |
|--------------|------------------------------------------|
| `index.html` | Main page and structure of the interface |
| `style.css`  | Styling of the pages                     |
| `script.js`  | Client-side behaviour and interactivity  |

Add the backend (Java) files and database scripts to this list as they are included in the repository.

## Setup and Deployment

1. Make sure Java, MySQL and Apache Tomcat are installed.
2. Create a MySQL database with tables for users, recruiters, jobs and applications.
3. Configure the JDBC connection details (database URL, username, password) in the Java code.
4. Configure Apache Tomcat and deploy the web application on it.
5. Open the application in a browser through the Tomcat server address.
6. Test registration, login, job search, recommendations and applications.

## Testing

The project was tested with unit, integration, system, functional, security and usability testing. Sample checks include:

- Valid registration creates an account
- Correct login succeeds; an incorrect password shows an error
- Searching "Java" displays Java-related jobs
- Skills "Java, SQL" display matching jobs
- Clicking Apply submits the application
- Recruiters can post jobs with valid details

## Future Enhancements

- AI-based resume analysis
- Video interviews and automatic interview scheduling
- Background verification
- Mobile application
- Integration with external job portals
- Online training, salary negotiation and a payment gateway
