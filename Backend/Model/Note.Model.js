const DB = require("../Config/DB");
class NoteModel {
  static async findAll() {
    const [note] = await DB.query(
      `SELECT * FROM notes JOIN users ON notes.u_id = users.user_id`,
    );
    return note;
  }
  static async findById(user_id) {
    const [note] = await DB.query(
      `SELECT * FROM notes JOIN users ON notes.u_id Where  users.user_id=?`,
      [user_id],
    );
    return note;
  }
  static async create(user_id, title, catergory, description) {
    const [note] = await DB.query(
      `INSERT INTO notes (u_id , title, category , description) Values(?,?,?,?)`,
      [user_id, title, catergory, description],
    );
    return note;
  }
}
module.exports = NoteModel;
