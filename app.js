require("dotenv").config();
const mongoose = require("mongoose");
const prompt = require("prompt-sync")();
const Customer = require("./models/Customer");

//connect to mongo
const connect = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("connected to mongodb suuccssffully!");
  } catch (error) {
    console.log("error conencting to mongo", error);
    process.exit(1); //exit if conenction fail
  }
};

//create CRUD
const createCustomer = async () => {
  const name = prompt("what is your customer name?");
  const age = prompt("what is your customer age?");

  try {
    const customer = await Customer.create({
      name: name,
      age: Number(age),
    });
    console.log("customer created successfully!");
    console.log(`id: ${customer._id} , Name: ${customer.name} `);
  } catch (error) {
    console.log("error creating customer", error.mesage);
  }
};

// read , view customers
const viewCustomers = async () => {
  try {
    const customers = await Customer.find();

    if (customers.length === 0) {
      console.log("no customers found");
      return;
    }

    console.log("Below is a list of customers");
    customers.forEach((customer) => {
      console.log(`id: ${customer._id} - name: ${customer.name}`);
    });
    console.log("");
  } catch (error) {
    console.log("error viewing customer", error.message);
  }
};

//UPDATE existing customer record
const updateCustomer = async () => {
  await viewCustomers(); // show the current customer

  const id = prompt("put id of customer you would like to update here");
  const newName = prompt("what is customers new name?");
  const newAge = prompt("what is the customers new age?");

  try {
    const customer = await Customer.findByIdAndUpdate(
      id,
      { name: newName, age: Number(newAge) },
      { new: true }
    );

    if (customer) {
      console.log("Cusotmer updated successfully");
      console.log(`id: ${customer._id} - name: ${customer.name}`);
    } else {
      console.log("customer not found");
    }
  } catch (error) {
    console.log("error udpateing customer", error.message);
  }
};

//delete remove customer
const deleteCustomer = async () => {
  await viewCustomers();
  const id = prompt("what is id of customer you wanna delete");

  try {
    const customer = await Customer.findByIdAndDelete(id);

    if (customer) {
      console.log("customer deleted succesfully");
    } else {
      console.log("customer not found");
    }
  } catch (error) {
    console.log("error deleting customer", error.message);
  }
};

// main menu
const showMenu = () => {
  console.log("what do u wanna do?");
  console.log("1. Create a customer");
  console.log("2. view all customer");
  console.log("3. update a customer");
  console.log("4. Delete a customer");
  console.log("5. Quit");

  const choice = prompt("number of action to run");
  return choice;
};

//main app
const runApp = async () => {
  console.log("welcome to the CRM");

  let running = true;

  while (running) {
    const choice = showMenu();

    switch (choice) {
      case "1":
        await createCustomer();
        break;
      case "2":
        await viewCustomers();
        break;
      case "3":
        await updateCustomer();
        break;
      case "4":
        await deleteCustomer();
        break;
      case "5":
        console.log("\nExiting...");
        running = false;
        break;
      default:
        console.log("\nInvalid choice. Please try again.\n");
    }
  }

  //close the databse connection
  await mongoose.connection.close();
  console.log("connection closedf.");
};

//start application
const start = async () => {
  await connect();
  await runApp();
};

start();
