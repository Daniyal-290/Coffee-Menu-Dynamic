document.addEventListener('DOMContentLoaded', () => {
    
    const menuContainer = document.getElementById('menu-container');
    const searchBox = document.getElementById('search-box');
    const addItemForm = document.getElementById('add-item-form');

   
    let allMenuItems = [];


    const displayMenuItems = (items) => {
        
        menuContainer.innerHTML = '';
        
        
        if (items.length === 0) {
            menuContainer.innerHTML = '<p>No menu items found.</p>';
            return;
        }

        
        items.forEach(item => {
            const menuItemElement = document.createElement('div');
            menuItemElement.classList.add('menu-item');
            
            
            const price = parseFloat(item.price).toFixed(2);

            menuItemElement.innerHTML = `
                <h3>${item.name}</h3>
                <p class="price">$${price}</p>
                <p>${item.description}</p>
            `;
            menuContainer.appendChild(menuItemElement);
        });
    };

    const saveToLocalStorage = () => {
        
        localStorage.setItem('menuItems', JSON.stringify(allMenuItems));
    };

    const loadInitialData = async () => {
        try {
            const response = await fetch('menu.json');
            const jsonItems = await response.json();

            const storedItems = JSON.parse(localStorage.getItem('menuItems')) || [];

            if (storedItems.length > 0) {
                allMenuItems = storedItems;
            } else {
                allMenuItems = jsonItems;
                saveToLocalStorage(); 
            }

            displayMenuItems(allMenuItems);
        } catch (error) {
            console.error('Failed to load menu data:', error);
            menuContainer.innerHTML = '<p>Could not load menu data. Please try again later.</p>';
        }
    };

    searchBox.addEventListener('input', (event) => {
        const searchTerm = event.target.value.toLowerCase();
        
        const filteredItems = allMenuItems.filter(item => 
            item.name.toLowerCase().includes(searchTerm)
        );
        
        displayMenuItems(filteredItems);
    });

    addItemForm.addEventListener('submit', (event) => {
    
        event.preventDefault();

        const name = document.getElementById('item-name').value;
        const price = document.getElementById('item-price').value;
        const description = document.getElementById('item-description').value;

        const newItem = {
            name: name,
            price: parseFloat(price),
            description: description
        };

        allMenuItems.push(newItem);

        saveToLocalStorage();
        
        displayMenuItems(allMenuItems);
        
        addItemForm.reset();
    });

    loadInitialData();
});