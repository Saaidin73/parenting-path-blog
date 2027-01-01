// Minimal package installer - downloads tarballs directly
const https = require('https');
const { createWriteStream, createReadStream, mkdirSync, writeFileSync, readFileSync, existsSync } = require('fs');
const { resolve, dirname } = require('path');
const { createGunzip } = require('zlib');
const { pipeline } = require('stream');
const { promisify } = require('util');
const { execSync } = require('child_process');

const pipelineAsync = promisify(pipeline);
const cwd = process.cwd();

// npm registry package info
async function getPackageInfo(name) {
  return new Promise((resolve, reject) => {
    https.get(`https://registry.npmjs.org/${encodeURIComponent(name)}`, { timeout: 30000 }, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => {
        try { resolve(JSON.parse(data)); }
        catch(e) { reject(new Error(`Failed to parse ${name}: ${e.message}`)); }
      });
    }).on('error', reject).on('timeout', function() { this.destroy(); reject(new Error('timeout')); });
  });
}

async function main() {
  console.log('Reading package.json...');
  const pkg = JSON.parse(readFileSync(resolve(cwd, 'package.json'), 'utf8'));
  const deps = pkg.dependencies || {};
  console.log('Dependencies:', Object.keys(deps).join(', '));

  // Parse each dependency to get name and range
  for (const [name, range] of Object.entries(deps)) {
    console.log(`\nResolving ${name}@${range}...`);
    
    try {
      // Get package metadata
      const info = await getPackageInfo(name);
      const version = info['dist-tags']?.latest || Object.keys(info.versions).pop();
      console.log(`Latest version: ${version}`);
      
      const pkgData = info.versions[version];
      if (!pkgData) { console.log(`  No data for version ${version}`); continue; }
      
      const tarball = pkgData.dist?.tarball;
      if (!tarball) { console.log(`  No tarball for ${name}`); continue; }
      
      console.log(`Downloading ${tarball}...`);
      
      // Download and extract tarball
      const targetDir = resolve(cwd, 'node_modules', name);
      mkdirSync(targetDir, { recursive: true });
      
      await new Promise((resolve, reject) => {
        https.get(tarball, { timeout: 120000 }, async (res) => {
          if (res.statusCode !== 200) {
            reject(new Error(`HTTP ${res.statusCode}`));
            return;
          }
          
          // Extract tar.gz - extract the first directory's contents into targetDir
          // We'll use a simpler approach: use child_process to extract
          const tmpFile = resolve(cwd, `.tmp-${name}.tgz`);
          const fileStream = createWriteStream(tmpFile);
          await pipelineAsync(res, fileStream);
          
          // Now extract using node's built-in zlib + tar
          // Use child_process to run tar or use a simple approach
          console.log(`  Downloaded, extracting...`);
          
          // Read tar.gz and extract package contents
          const { constants } = require('os');
          const zlib = require('zlib');
          const fs = require('fs');
          const path = require('path');
          
          // Use node's built-in tar support
          await new Promise((res2, rej2) => {
            const gunzip = zlib.createGunzip();
            const entries = [];
            let buffer = Buffer.alloc(0);
            
            // Simple tar extract using execSync with tar command
            const result = execSync(
              `"${process.execPath}" -e `
              + `"const fs=require('fs');const z=require('zlib');const p=require('path');`
              + `const buf=fs.readFileSync('${tmpFile.replace(/\\/g, '\\\\')}');`
              + `const gunzipped=z.gunzipSync(buf);`
              + `const target='${targetDir.replace(/\\/g, '\\\\')}';`
              + `let i=0;`
              + `while(i<gunzipped.length-512){`
              + `const name=gunzipped.subarray(i,i+100).toString().replace(/\\\\0/g,'').trim();`
              + `if(!name)break;`
              + `const size=parseInt(gunzipped.subarray(i+124,i+136).toString(),8);`
              + `const type=gunzipped[i+156];`
              + `const fpath=p.join(target,name.replace(/^[^/]+\\\\//,''));`
              + `if(type==='5'){try{fs.mkdirSync(fpath,{recursive:true})}catch(e){}}`
              + `else if(type==='0'||type===''){`
              + `const start=i+512;const padded=Math.ceil(size/512)*512;`
              + `if(name.includes('package/')){`
              + `try{fs.mkdirSync(p.dirname(fpath),{recursive:true})}catch(e){}`
              + `fs.writeFileSync(fpath,gunzipped.subarray(start,start+size));`
              + `}}`
              + `i+=512+Math.ceil(size/512)*512;`
              + `}`,
              { timeout: 30000 }
            );
            
            // Clean up temp file
            try { fs.unlinkSync(tmpFile); } catch(e) {}
            console.log(`  Extracted to ${targetDir}`);
            res2();
          });
          
          resolve();
        }).on('error', reject).on('timeout', function() { this.destroy(); reject(new Error('timeout')); });
      });
      
      console.log(`  ${name}@${version} installed successfully`);
    } catch (e) {
      console.error(`  Failed to install ${name}: ${e.message}`);
    }
  }
  
  console.log('\nDone');
}

main().catch(console.error);