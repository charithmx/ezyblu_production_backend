const db = require("./db");
const helper = require("../helper");
const config = require("../config");

async function getMultiple(page = 1) {
  const offset = helper.getOffset(page, config.listPerPage);
  const rows = await db.query(`SELECT * FROM project_details`, [
    offset,
    config.listPerPage,
  ]);
  const data = helper.emptyOrRows(rows);
  const meta = { page };

  return {
    data,
    meta,
  };
}

async function getUser(userName) {
  const rows = await db.query(
    `SELECT * FROM project_details WHERE username=?`,
    [userName]
  );
  const data = helper.emptyOrRows(rows);

  return {
    data,
  };
}

async function getProjectsByUser(userName) {
  const rows = await db.query(
    `SELECT DISTINCT project_id FROM user_projects WHERE username=?`,
    [userName]
  );
  const dataRows = helper.emptyOrRows(rows);
  let data = [];
  for (let index = 0; index < dataRows.length; index++) {
    data.push(dataRows[index].project_id);
  }
  return {
    data,
  };
}

async function getFormsByUser(userName,projectidList) {
  let forms = []
  for (let index = 0; index < projectidList.length; index++) {
    let id = projectidList[index];
    const rows = await db.query(
      `SELECT form_id FROM user_projects WHERE username=? AND project_id=?`,
      [userName, id]
    );
    const dataRows = helper.emptyOrRows(rows);
    for (let index = 0; index < dataRows.length; index++) {
      forms.push(dataRows[index].form_id);
    }
  }
  return {
    forms,
  };
}

async function getFormsByProjectsAndUser(userName,projectid) {
  const rows = await db.query(
    `SELECT form_id FROM user_projects WHERE username=? AND project_id=?`,
    [userName,projectid]
  );
  const dataRows = helper.emptyOrRows(rows);
  let data = [];
  for (let index = 0; index < dataRows.length; index++) {
    data.push(dataRows[index].form_id);
  }
  return {
    data,
  };
}

module.exports = {
  getMultiple,
  getUser,
  getProjectsByUser,
  getFormsByUser,
  getFormsByProjectsAndUser
};
