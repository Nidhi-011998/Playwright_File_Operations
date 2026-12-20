
import { test, expect } from '@playwright/test';

import path from 'path';

import fs from 'fs/promises';


// Project file paths

const uploadFilePath = path.join(
  process.cwd(),
  'tests',
  'test-data',
  'upload-sample.txt'
);

const downloadDirectory = path.join(
  process.cwd(),
  'downloads'
);


// TEST CASE 1: FILE UPLOAD

test('should upload a text file successfully', async ({ page }) => {

  // Step 1: Open upload page

  await page.goto('/upload');


  // Step 2: Verify upload page is displayed

  await expect(page.locator('h3'))
    .toHaveText('File Uploader');


  // Step 3: Verify test file exists locally

  const fileStats = await fs.stat(uploadFilePath);

  expect(fileStats.isFile()).toBeTruthy();


  // Step 4: Locate file upload input

  const fileUpload = page.locator('#file-upload');


  // Step 5: Upload the file

  await fileUpload.setInputFiles(uploadFilePath);


  // Step 6: Click Upload button

  await page.locator('#file-submit').click();


  // Step 7: Verify success heading

  await expect(page.locator('h3'))
    .toHaveText('File Uploaded!');


  // Step 8: Verify uploaded filename

  await expect(page.locator('#uploaded-files'))
    .toHaveText('upload-sample.txt');

});


// TEST CASE 2: FILE DOWNLOAD

test('should download a file and verify its content', async ({ page }) => {

  // Step 1: Open download page

  await page.goto('/download');


  // Step 2: Locate downloadable files

  const downloadLinks = page.locator('#content a');


  // Step 3: Verify downloadable files are available

  await expect(downloadLinks.first()).toBeVisible();


  // Step 4: Wait for download event before clicking

  const downloadPromise = page.waitForEvent('download');


  // Step 5: Click first downloadable file

  await downloadLinks.first().click();


  // Step 6: Capture download object

  const download = await downloadPromise;


  // Step 7: Get downloaded filename

  const fileName = download.suggestedFilename();

  expect(fileName).toBeTruthy();


  // Step 8: Create download directory

  await fs.mkdir(downloadDirectory, { recursive: true });


  // Step 9: Define download destination

  const downloadedFilePath = path.join(
    downloadDirectory,
    fileName
  );


  // Step 10: Save downloaded file

  await download.saveAs(downloadedFilePath);


  // Step 11: Verify downloaded file exists

  const downloadedFileStats = await fs.stat(downloadedFilePath);

  expect(downloadedFileStats.isFile()).toBeTruthy();


  // Step 12: Verify downloaded file is not empty

  expect(downloadedFileStats.size).toBeGreaterThan(0);


  // Step 13: Read downloaded file content

  const downloadedContent = await fs.readFile(downloadedFilePath);


  // Step 14: Verify downloaded content

  expect(downloadedContent.length).toBeGreaterThan(0);


  console.log('Downloaded file:', fileName);

  console.log('Downloaded file size:', downloadedFileStats.size);

  console.log('Download location:', downloadedFilePath);

});


// CLEANUP: Remove downloaded files after tests

// test.afterEach(async () => {

//   await fs.rm(downloadDirectory, {
//     recursive: true,
//     force: true
//   });

// });
