const execa = require('execa');
const fs = require('fs');
const path = require('path');

const wppath = path.join(__dirname, '../../build/wordpress');
const execOptions = { cwd: wppath, };

async function downloadWordPress() {
    fs.mkdirSync('./build/');
    fs.mkdirSync('./build/wordpress');
    // Use the zip. WP-CLI before 3.0 cuts file names at 100 characters when it
    // unpacks the default .tar.gz, which breaks WordPress's AI client library.
    await execa('wp', ['core', 'download', 'https://wordpress.org/latest.zip'], execOptions);
    await execa('wp', ['core', 'verify-checksums'], execOptions);
}

module.exports = downloadWordPress;
