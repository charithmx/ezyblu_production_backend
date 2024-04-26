
const queries = {
    INSERT_PROTOTYPE: `INSERT INTO prototype (form_name, prototype_link, prototype_name, project_id) VALUES ?`,
    
    INSERT_FORM: `INSERT INTO user_projects (id, username, project_id,form_id,form_name) VALUES (NULL, ?, ?, ?, ?)`,

    DELETE_FORM: `DELETE FROM user_projects WHERE form_id=?`,

    UPDATE_FORM: `UPDATE user_projects SET form_name = ? WHERE form_id = ?`,
};

module.exports = queries;
