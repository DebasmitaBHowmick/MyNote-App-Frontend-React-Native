import SQLite from "react-native-sqlite-storage";

SQLite.enablePromise(true);
const databaseName = "notes.db";

export async function openDb(){
    return SQLite.openDatabase({name: databaseName, location: "default"});
}
