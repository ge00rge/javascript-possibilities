const p = new Promise((resolve, reject) => {
  const a = 4 + 1;
  if (a === 6) {
    resolve("sucess!");
  } else {
    reject("Fail!!");
  }
});

p.then((response) => {
  console.log(`This is a good result, output: ${response}`);
}).catch((err) => {
  console.log(`This is sheeet, output: ${err}`);
});
