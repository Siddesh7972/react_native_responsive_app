#!/usr/bin/env node

/**
 * Test script for React Native Responsive App POC
 * This script helps test different screen sizes and orientations
 */

const { execSync } = require('child_process');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log('🚀 React Native Responsive App POC Test Script');
console.log('==============================================\n');

const testScenarios = [
  {
    name: 'iPhone SE (Portrait)',
    width: 375,
    height: 667,
    orientation: 'portrait',
  },
  {
    name: 'iPhone SE (Landscape)',
    width: 667,
    height: 375,
    orientation: 'landscape',
  },
  {
    name: 'iPhone 12 Pro (Portrait)',
    width: 390,
    height: 844,
    orientation: 'portrait',
  },
  {
    name: 'iPhone 12 Pro (Landscape)',
    width: 844,
    height: 390,
    orientation: 'landscape',
  },
  {
    name: 'iPad (Portrait)',
    width: 768,
    height: 1024,
    orientation: 'portrait',
  },
  {
    name: 'iPad (Landscape)',
    width: 1024,
    height: 768,
    orientation: 'landscape',
  },
  {
    name: 'iPad Pro (Portrait)',
    width: 834,
    height: 1194,
    orientation: 'portrait',
  },
  {
    name: 'iPad Pro (Landscape)',
    width: 1194,
    height: 834,
    orientation: 'landscape',
  },
];

function runCommand(command) {
  try {
    execSync(command, { stdio: 'inherit' });
  } catch (error) {
    console.error(`❌ Error running command: ${command}`);
    console.error(error.message);
  }
}

function testScenario(scenario) {
  console.log(`\n📱 Testing: ${scenario.name}`);
  console.log(`   Dimensions: ${scenario.width}x${scenario.height}`);
  console.log(`   Orientation: ${scenario.orientation}`);
  
  // In a real testing environment, you would set up the device dimensions
  // For now, we'll just log the expected behavior
  console.log('   Expected behavior:');
  
  if (scenario.width < 576) {
    console.log('   - Screen size: XS');
    console.log('   - Grid columns: 1 (portrait), 2 (landscape)');
    console.log('   - Font multiplier: 0.9x');
  } else if (scenario.width < 768) {
    console.log('   - Screen size: SM');
    console.log('   - Grid columns: 2 (portrait), 3 (landscape)');
    console.log('   - Font multiplier: 1.0x');
  } else if (scenario.width < 992) {
    console.log('   - Screen size: MD');
    console.log('   - Grid columns: 3 (portrait), 4 (landscape)');
    console.log('   - Font multiplier: 1.1x');
  } else if (scenario.width < 1200) {
    console.log('   - Screen size: LG');
    console.log('   - Grid columns: 4 (portrait), 5 (landscape)');
    console.log('   - Font multiplier: 1.2x');
  } else {
    console.log('   - Screen size: XL');
    console.log('   - Grid columns: 5 (portrait), 6 (landscape)');
    console.log('   - Font multiplier: 1.3x');
  }
}

function showMenu() {
  console.log('\n📋 Test Options:');
  console.log('1. Run all test scenarios');
  console.log('2. Test specific scenario');
  console.log('3. Start development server');
  console.log('4. Run iOS simulator');
  console.log('5. Run Android emulator');
  console.log('6. Exit');
  
  rl.question('\nSelect an option (1-6): ', (answer) => {
    switch (answer) {
      case '1':
        console.log('\n🧪 Running all test scenarios...');
        testScenarios.forEach(testScenario);
        showMenu();
        break;
        
      case '2':
        console.log('\n📱 Available scenarios:');
        testScenarios.forEach((scenario, index) => {
          console.log(`${index + 1}. ${scenario.name}`);
        });
        
        rl.question('\nSelect scenario number: ', (scenarioIndex) => {
          const index = parseInt(scenarioIndex) - 1;
          if (index >= 0 && index < testScenarios.length) {
            testScenario(testScenarios[index]);
          } else {
            console.log('❌ Invalid scenario number');
          }
          showMenu();
        });
        break;
        
      case '3':
        console.log('\n🚀 Starting development server...');
        runCommand('npm start');
        break;
        
      case '4':
        console.log('\n🍎 Starting iOS simulator...');
        runCommand('npm run ios');
        break;
        
      case '5':
        console.log('\n🤖 Starting Android emulator...');
        runCommand('npm run android');
        break;
        
      case '6':
        console.log('\n👋 Goodbye!');
        rl.close();
        break;
        
      default:
        console.log('❌ Invalid option. Please select 1-6.');
        showMenu();
        break;
    }
  });
}

// Start the interactive menu
showMenu();
