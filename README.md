# A basic REST API

This is a basic REST API I created using **node.js**, **express** and **mongoose**. It exposes endpoints to perform **CRUD** (Create, Read, Update & Delete) operations in a collection named *'users'*.

## What is a REST API?

**REST API** stands for **Representational State Transfer Application Programming Interface**.

It's a set of rules and tools that allows different software applications to communicate with each other over the internet.

### A REST API follows the following guidelines (REST constraints)

1. **Client-server architecture**

2. **Statelessness**

3. **Cacheability**: Responses from the server must indicate whether they are cacheable (e.g., via HTTP headers like Cache-Control).

4. **Layered System**: The architecture can include multiple layers (e.g., load balancers, gateways, or proxies) between the client and server. The client doesn’t need to know whether it’s interacting with the end server or an intermediary.

5. Uniform interface: The API provides a standardized way to interact with resources using four sub-constraints:
   i. **Resource identification**: Each resource (e.g., a user, post) is identified by a unique URL (e.g., /users/123).
   ii. **Resource manipulation through representations**: Clients interact with resources via representations (e.g., JSON or XML).
   iii. **Self-descriptive messages**: Requests and responses contain all necessary metadata (e.g., HTTP headers, status codes) to describe the action.
   iv. **HATEOAS (Hypermedia as the Engine of Application State)
   **: Responses include links to related resources, guiding clients on possible next actions.

6. **Code on demand (optional)**: Servers can optionally send executable code (e.g., JavaScript) to clients to extend functionality.
