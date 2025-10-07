async function fetchData() {
  console.log('ユーザーデータの取得を開始します。');

  try {
    const response = await fetch ('https://jsonplaceholder.typicode.com/users');
    const users = await response.json();
    
    console.log(`データ取得が完了しました。取得件数： ${users.length}`);
    console.log('ユーザー一覧：');
    for (let i = 0; i < users.length; i++) {
      console.log(users[i].name);
    }
  } catch (err) {
    console.log('エラー発生：' + err);
  }

  console.log('ユーザーデータの取得が終了しました。');
}

console.log('fetchData()関数を実行します。');
fetchData();
console.log('fetchData()関数を実行しました。');

let count = 1;
const interval = setInterval(() => {
  console.log(`別の処理を実行中... ${count++}`);
  if (count > 10) clearInterval(interval);
}, 100);