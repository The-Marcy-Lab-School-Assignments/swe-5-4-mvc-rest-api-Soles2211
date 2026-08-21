Short Response Questions
========================

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use exact terms and concepts from the lesson.

Your responses will each be evaluated out of 3 points for writing quality and 3 points for technical accuracy (6 points per question, 30 points total).

* * *

Question 1 — REST Principles
----------------------------

The Todo Tracker API is a **RESTful** API. Identify at least **3 specific design decisions** in the API that make it RESTful, and explain what each one communicates to a client developer. Consider the URL structure, HTTP methods, and status codes used.

**Your answer here**:

The design decisions that make the Todo Tracker API RESTful is that the endpoint URLs describe resources, each endpoint uses specific HTTP methods, and the responses use proper status codes. The URLs describing the resource rather than the action makes it clear what resource is being manipulated, and removes the redundancy of describing the action which is already mentioned in the HTTP method. The status codes increase the predictability of an API and makes it easier to debug. Ultimately, these guidelines make an API more predictable and intuitive for the client.

* * *

Question 2 — Separation of Concerns
-----------------------------------

What problem is caused by mixing data logic and request/response logic in a single file? What does separating them into a model and controller enable? Be specific about what gets harder and what gets easier.

**Your answer here**:

When you mix data logic and request/response logic in a single file, it makes it difficult to scale, maintain and deploy the application because all of the application is packed together, becoming a "code monolith". Separating them into a model and controller enables the application to have better organization. The model layer handles all of the data logic, while the controller layer processes user inputs, uses data from the models and sends a response back for the views to be updated. With all of our code in a single file, it is difficult to test specific parts of our application without interfering with other parts of the code. For example, if you wanted to interact with an array of books in a digital library application, you wouldn't be able to interact with that array without sending the server a request.

* * *

Question 3 — Request Lifecycle
------------------------------

Walk through what happens, step by step, when the user clicks a checkbox to toggle a todo's `isDone` field. Name each file and function in your MVC structure that gets involved, in the order it runs, and describe what it does.

**Your answer here**:

When a user clicks a checkbox to toggle a todo's `isDone` field, the `app.patch("/api/todos/:id", todoControllers.updateTodo);`  
endpoint in `index.js` is triggered. It uses the `todoControllers.updateTodo` property, which checks to see if the `isDone` property of the todo is a boolean. If it is a boolean, the todo is selected by its `id` property and its `isDone` property is updated using the update property of the `todoModel`. The controller sends this update back to the view with a `200` status code for the successfully updated resource, and the box is marked as done. If `isDone` is not a boolean, the controller will instead send a `400` error with the message "Invalid request body".

* * *

Question 4 — Code Sorting
-------------------------

Below is a `createTodo` function that does everything in one place. For each numbered line, identify whether it belongs in the **model** or the **controller**, and explain why.

    const createTodo = (req, res) => {
      /* 1 */ const { task } = req.body;
      /* 2 */ if (!task) return res.status(400).send({ message: 'task is required' });
      /* 3 */ const newTodo = { id: getId(), task, isDone: false };
      /* 4 */ todos.push(newTodo);
      /* 5 */ res.status(201).send(newTodo);
    };

**Your answer here**:

Lines 1, 2, and 5 belong in the controller since the `req`, `res` logic and the status codes are part of sending and receiving data to and from the views. Lines 3 and 4 show the logic that manages the data needed in order to create a new todo, therefore it belongs in the model.