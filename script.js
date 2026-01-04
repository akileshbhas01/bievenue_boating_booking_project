// Wait until the page is fully loaded
window.onload = function() {
    // Hide the loader and show the content
    document.getElementById('loader').style.display = 'none';
    document.getElementById('content').style.display = 'block';
  };
  


function closeNavbar() {
    document.getElementById("navbarNav").classList.remove("show");
}


document.getElementById('ridedate').addEventListener('click', function (event) {
    this.showPicker();
});

document.getElementById('ridedate').addEventListener('keydown', function (event) {
    event.preventDefault();
});

//drop down time
document.addEventListener('DOMContentLoaded', function () {
    const input = document.getElementById('dropdown-input');
    const dropdownList = document.getElementById('dropdown-list');
    const items = dropdownList.getElementsByClassName('dropdown-item');
    let isMouseDownOnDropdown = false;

    input.addEventListener('input', function () {
        const filter = input.value.toLowerCase();
        let hasVisibleItems = false;

        for (let item of items) {
            if (item.textContent.toLowerCase().includes(filter)) {
                item.style.display = '';
                hasVisibleItems = true;
            } else {
                item.style.display = 'none';
            }
        }

        dropdownList.classList.toggle('hidden', !hasVisibleItems);
    });

    input.addEventListener('focus', function () {
        dropdownList.classList.remove('hidden');
    });

    dropdownList.addEventListener('mousedown', function () {
        isMouseDownOnDropdown = true;
    });

    dropdownList.addEventListener('mouseup', function () {
        isMouseDownOnDropdown = false;
    });

    input.addEventListener('blur', function () {
        setTimeout(() => {
            if (!isMouseDownOnDropdown) {
                dropdownList.classList.add('hidden');
            }
        }, 200);
    });

    for (let item of items) {
        item.addEventListener('click', function () {
            input.value = item.textContent;
            dropdownList.classList.add('hidden');
        });
    }
});


function changeValue(id, delta, package) {
    var input = document.getElementById(id);
    if (!input) {
        console.error(`Element with ID ${id} not found.`);
        return;
    }

    if (package === "NORMAL_PACKAGE") {
        input.max = 24
    }
    else if (package === "BIRTHDAY_BLASH") {
        input.max = 12
    }
    else if (package === "COUPLE_RIDE") {
        input.max = 12
    }
    else if (package === "FAMILY_RIDE") {
        input.max = 24
    }

    var currentValue = parseInt(input.value, 10);
    var min = parseInt(input.min, 10);
    var max = parseInt(input.max, 10);
    var newValue = currentValue + delta;

    if (newValue >= min && newValue <= max) {
        input.value = newValue;
    }
}


//clear value in model
const clearModel = () => {
    document.getElementById('ridedate').value = '';
    document.getElementById('dropdown-input').value = '';
    const adultSeats = document.getElementsByClassName('adult');
    for (let adultInput of adultSeats) {
        adultInput.value = 0;
    }
    const childSeats = document.getElementsByClassName('children');
    for (let childInput of childSeats) {
        childInput.value = 0;
    }
    const status = document.getElementById('availabilityStatus');
    status.innerHTML = '';
    status.style.color = '';
};

//set current date as min date to select
document.addEventListener('DOMContentLoaded', () => {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0'); // January is 0!
    const yyyy = today.getFullYear();
    const minDate = `${yyyy}-${mm}-${dd}`;

    document.getElementById('ridedate').setAttribute('min', minDate);
});


//API

function convertDateFormat(dateString) {
    const [year, month, day] = dateString.split('-');
    return `${day}/${month}/${year}`;
}


const checkdate = () => {
    const date = document.getElementById('ridedate').value;
    const timeSlot = document.getElementById('dropdown-input').value;
    const adultSeats = document.getElementsByClassName('adult');
    const status = document.getElementById('availabilityStatus')

    if ( !date || !timeSlot || !adultSeats) {
        alert("Please fill in all required fields.");
        return;
    }

    const data = {
        date: convertDateFormat(date),
        time_slot: timeSlot.toUpperCase().replace(/\s+/g, ''),
        package_name: "NORMAL_PACKAGE",
        adult_seats: parseInt(adultSeats[0].value) || 0,
    };

    console.log(data)
    fetch('/api/v1/bookings/check-date', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Cookie': 'connect.sid=s%3AnAnuYSeF17RN5DUXPFHQwLeIF-tLp6Vi.XBQLYtEx2fsrppfYLE91SsAuV4DudmOj2LTCNQIFOA0'
        },
        body: JSON.stringify(data)
    })
        .then(response => response.json())
        .then(data => {
            if (data.statusCode === 200) {
                console.log(data.isAvailable)
                if (data.data.isAvailable) {
                    status.innerHTML = "Seats are available"
                    status.style.color = "green"
                } else {
                    status.innerHTML = "No seats are available"
                    status.style.color = "red"
                }
            } else {
                status.innerHTML = "Please fill in all fields"
                status.style.color = "red"
            }
            setTimeout(() => {
                status.innerHTML = "";
            }, 10000);
        })
        .catch((error) => {
            console.error('Error:', error);
        });
};




