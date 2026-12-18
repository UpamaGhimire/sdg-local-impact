# NETWORK REPORT

## Project: Sustainable Cities and Communities (SDG 11)

### 1. Introduction
This project is a website developed to identify and present the problems faced by people in the local community. It provides information collected from 15 respondents through interviews and observations. The website is developed using HTML, CSS, JavaScript and JSON.

### 2. HTTP Methods
HTTP methods are used for communication between a web browser and a web server.

- **GET:** Used to request data from the server. In this project, GET is used to fetch information from data.json.
- **POST:** Used to submit new information to a server.
- **PUT:** Used to update existing information on a server.
- **DELETE:** Used to delete existing information from a server.

Note: This project mainly uses GET to fetch data.json. The other methods are included for explanation and are not directly implemented in this project.

### 3. HTTP Status Codes
HTTP status codes indicate the result of a request.

- **200 OK:** The request was successful.
- **201 Created:** A new resource was successfully created.
- **400 Bad Request:** The request contains incorrect information.
- **404 Not Found:** The requested resource could not be found.
- **500 Internal Server Error:** An unexpected server error occurred.

### 4. Response Headers
Response headers provide additional information about the server's response.

Three common response headers are:

- **Content-Type:** Indicates the type of content being sent, such as text/html or application/json.
- **Cache-Control:** Provides instructions about how the browser should cache resources.
- **Content-Length:** Indicates the size of the response body in bytes.

### 5. Page Reload Behaviour
When the website is reloaded, the browser loads the HTML, CSS and JavaScript files again. JavaScript fetches the information from data.json and displays the community problems.

New problems submitted through the form are saved in the browser's localStorage. Therefore, they remain available after reloading the page in the same browser. However, they are not permanently stored in the original data.json file or on a server.

### 6. URL Structure
A URL (Uniform Resource Locator) is the address used to access a website or resource.

Example:

https://example.com/index.html

Parts of the URL:

- **https:** Protocol used to access the website securely.
- **example.com:** Domain name of the website.
- **/index.html:** Path of the requested webpage.

The actual project URL will be added after publishing the website.

### 7. DNS and nslookup
DNS (Domain Name System) converts domain names into IP addresses so that browsers can locate websites.

The nslookup command is used to find DNS information about a domain name.

Example command:

```bash
nslookup google.com
```

This command displays DNS information, including the IP addresses associated with the domain.

### 8. Static vs Dynamic Website
A static website displays fixed content, while a dynamic website can display changing information based on user interaction or data.

Our project uses HTML and CSS for the structure and design, JavaScript for interactive features, and JSON for storing community information.

The website has dynamic features such as searching, filtering, sorting and displaying survey records. However, submitted form data is stored only in the browser's localStorage and is not permanently stored on a server.

### 9. Conclusion
This project demonstrates the use of basic networking concepts and web technologies. It helps us understand HTTP methods, status codes, DNS, URLs and the difference between static and dynamic websites. It also provides a platform to present local community problems and possible solutions.