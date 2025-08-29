console.log('Loading Autocomplete Feature 3');
const ADDRESS_AUTO_COMPLETE_INPUT_NAME = 'address_auto_complete';
const STREET_INPUT = 'address';
const CITY_INPUT = 'city';
const STATE_INPUT = 'state';
const POSTAL_INPUT = 'zip';
const COUNTRY_INPUT = 'country';

// Add flag to track if address is selected from the dropdown
let addressSelectedFromDropdown = false;

/**
 * Function to disable/enable the submit button and change its style
 * @param {boolean} isDisabled
 */
function toggleSubmitButton(isDisabled) {
  const forms = document.getElementsByTagName('form')
  for (const formItem of forms ) {
    const submitButton = formItem.querySelector('[type="submit"]');
    if (isDisabled) {
      submitButton.disabled = true;
      submitButton.style.backgroundColor = '#d1d6dc'; // Light gray for disabled state
      submitButton.style.color = '#888888'; // Dimmed text color
      submitButton.style.cursor = 'not-allowed'; // Disabled cursor
    } else {
      submitButton.disabled = false;
      submitButton.style.backgroundColor = ''; // Reset to original background color
      submitButton.style.color = ''; // Reset to original text color
      submitButton.style.cursor = ''; // Reset to original cursor style
    }
  }
}

/**
 * Function to populate data into the input fields of form
 * @param {*} element 
 * @param {*} value 
 */
function populateFields(element, value) {
  const elements = document.getElementsByName(element);
  if (!elements) console.log(`${element} not found`);
  for (const element of elements) {
    element.value = value;
  }
}

/**
 * Function to validate if all address fields are populated
 * @returns {boolean}
 */
function validateAddressFields() {
  const street = document.getElementsByName(STREET_INPUT)[0]?.value.trim();
  const city = document.getElementsByName(CITY_INPUT)[0]?.value.trim();
  const state = document.getElementsByName(STATE_INPUT)[0]?.value.trim();
  const zip = document.getElementsByName(POSTAL_INPUT)[0]?.value.trim();
  const country = document.getElementsByName(COUNTRY_INPUT)[0]?.value.trim();


  return (
    addressSelectedFromDropdown &&
    street &&
    city &&
    state &&
    zip &&
    country
  );
}

/**
 * Function to add listener to autocomplete input to search for address
 * @param {*} autocomplete 
 */
function addListener(autocomplete) {
  const addressInputs = document.getElementsByName(ADDRESS_AUTO_COMPLETE_INPUT_NAME);
  for (const addressInput of addressInputs) {
  // Add input event listener to track manual changes
  addressInput.addEventListener("input", function () {
    addressSelectedFromDropdown = false;
    toggleSubmitButton(true);
    
    // Show error by making the border red
    addressInput.style.border = '2px solid red';

    // Show an error message
    let errorMsg = addressInput.parentElement.querySelector('.address-error');
    if (!errorMsg) {
      errorMsg = document.createElement('div');
      errorMsg.className = 'address-error';
      errorMsg.style.color = '#ef6b51';
      errorMsg.style.fontSize = '.875rem';
      errorMsg.style.marginTop = '.70rem';
      addressInput.parentElement.appendChild(errorMsg);
    }
    errorMsg.textContent = 'Please select a complete address from the dropdown.';
  });

  autocomplete.addListener("place_changed", function () {
    const place = autocomplete.getPlace();
    if (!place) {
      console.error("Autocomplete's returned place contains no geometry");
      return;
    }

    addressSelectedFromDropdown = true;
    console.log("Address selected from dropdown:", place);

    // Clear any existing error message
    const errorMsg = addressInput.parentElement.querySelector(".address-error");
    if (errorMsg) {
      errorMsg.remove();
      addressInput.style.border = '2px solid #d1d6dc';
    }

    // Populate the form fields
    const addressComponents = place.address_components;
    let street = "";
    let city = "";
    let state = "";
    let zip = "";
    let country = "";

    const addressTypeMap = {
      street_number: (value) => (street = value + " "),
      route: (value) => (street += value),
      locality: (value) => (city = value),
      administrative_area_level_1: (value) => (state = value),
      postal_code: (value) => (zip = value),
      country: (value) => (country = value),
    };

    addressComponents.forEach((component) => {
      const addressType = component.types[0];
      const value = component.long_name;
      if (addressTypeMap[addressType]) {
        addressTypeMap[addressType](value);
      }
    });

    populateFields(STREET_INPUT, street);
    populateFields(CITY_INPUT, city);
    populateFields(STATE_INPUT, state);
    populateFields(POSTAL_INPUT, zip);
    populateFields(COUNTRY_INPUT, country);

    // Enable the submit button
    toggleSubmitButton(false);
  });
  }

  
}

/**
 * Initialize the Google Maps Autocomplete
 */
window.googleMapsLoaded = function () {
  try {
    const searchInputs = document.getElementsByName(ADDRESS_AUTO_COMPLETE_INPUT_NAME);
    if (!searchInputs || searchInputs.length === 0) console.log('Cannot find auto complete input field');
    let autocomplete = null;
    if (searchInputs.length === 1) {
      autocomplete = new google.maps.places.Autocomplete(searchInputs[0]);
      addListener(autocomplete);
    } else if (searchInputs.length === 2) {
      autocomplete = new google.maps.places.Autocomplete(searchInputs[0]);
      addListener(autocomplete);
      autocomplete = new google.maps.places.Autocomplete(searchInputs[1]);
      addListener(autocomplete);
    }

    // Disable the submit button initially
    toggleSubmitButton(true);
  } catch (error) {
    console.log('Error while running feature, ', error);
  }
};

// Load Google Maps API script
document.addEventListener('DOMContentLoaded', function () {
  setTimeout(function () {
    const googleMapsScript = document.createElement('script');
    googleMapsScript.src = "https://maps.googleapis.com/maps/api/js?key=AIzaSyB8oz7OK_Q7QfKd-nOTTyzmdKHpZ8U1DtIlibraries=places&callback=googleMapsLoaded";
    googleMapsScript.defer = true;
    const head = document.head || document.getElementsByTagName('head')[0];
    head.appendChild(googleMapsScript);
  }, 500);
});
