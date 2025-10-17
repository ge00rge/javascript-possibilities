// check https://rapidapi.com/guides/fetch-api-async-await

// https://www.youtube.com/watch?v=V_Kr9OSfDeU

function makeRequest(location) {
  return new Promise((resolve, reject) => {
    console.log(`Making request to ${location}`);
    if (location == "google") {
      resolve("google says hi");
    } else {
      reject("you can only speak to google");
    }
  });
}

function processRequest(response) {
  return new Promise((resolve, reject) => {
    console.log("Process response");
    resolve(`Extra info: ${response}`);
  });
}

// all code has been executed in order and waiting to the previous code
// to execute before going to the next.

// 1- promises without async await:
// makeRequest("google")
//   .then((response) => {
//     console.log("Response has been received");
//     return processRequest(response);
//   })
//   .then((processedResponse) => {
//     console.log(processedResponse);
//   })
//   .catch((err) => console.log(`Following err: ${err}`));

// 2- promises with async await:
// we indicate async so we can use awaits.
// make sure :
// - when using async await we wrap code in function with async,
// - await should be indicated to return result of the promise (not the promise)
async function doWork() {
  // code should wait until this function finishes and then pass to next.
  // response returns the resolved section of the promise
  try {
    const response = await makeRequest("google");
    console.log("Response has been received");
    const processedResponse = await processRequest(response);
    console.log(processedResponse);
  } catch (err) {
    console.log(err);
  }
}
doWork();
// next line code runs before doWork finishes because do work is an async
console.log("prueba");
