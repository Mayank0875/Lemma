const {query, pool} = require('./index.ts');

async function test() {
    try {
        const res = await query("select * from users");
        console.log(res.rows);
    } catch (err) {
        console.error(err);
    }
}

test();