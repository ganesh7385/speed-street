const bikeInfo = {
    1: {
        name: "Bike 1",
        model: "Model A",
        price: "500/day",
        description: "A great bike for city rides."
    },
    2: {
        name: "Bike 2",
        model: "Model B",
        price: "700/day",
        description: "Perfect for long trips."
    },
    3: {
        name: "Bike 3",
        model: "Model C",
        price: "600/day",
        description: "A sport bike for the adventurous."
    }
};

function showBikeDetails() {
    const bikeSelect = document.getElementById('bikeSelect');
    const bikeDetails = document.getElementById('bikeDetails');
    const bikeId = bikeSelect.value;

    if (bikeId) {
        const bike = bikeInfo[bikeId];
        bikeDetails.innerHTML = `
            <p><strong>Name:</strong> ${bike.name}</p>
            <p><strong>Model:</strong> ${bike.model}</p>
            <p><strong>Price:</strong> ${bike.price}</p>
            <p><strong>Description:</strong> ${bike.description}</p>
        `;
    } else {
        bikeDetails.innerHTML = '';
    }
}
