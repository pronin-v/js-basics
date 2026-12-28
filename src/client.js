async function* fetchUsers(url) {
  while (url) {
    let response = await fetch(url);
    let body = await response.json();
    let data = body.data;
    url = body.nextPageUrl;

    if(!data.length) return;
    
    for (let user of data) {
      yield user;
    }
  }
}

for await (let user of fetchUsers("http://localhost:3000/api/users")) {
  console.log("-> ", user);
}