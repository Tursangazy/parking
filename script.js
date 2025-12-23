 const totalSpots = 50;
        let parkingSpots = [];

        // Initialize parking spots
        function initParkingSpots() {
            parkingSpots = [];
            for (let i = 1; i <= totalSpots; i++) {
                const random = Math.random();
                let status;
                if (random < 0.4) status = 'available';
                else if (random < 0.8) status = 'occupied';
                else status = 'reserved';

                parkingSpots.push({
                    id: i,
                    status: status,
                    floor: Math.floor((i - 1) / 10) + 1,
                    section: String.fromCharCode(65 + Math.floor((i - 1) / 10))
                });
            }
            renderParkingSpots();
            updateStats();
        }

        // Render parking spots
        function renderParkingSpots() {
            const grid = document.getElementById('parking-grid');
            grid.innerHTML = '';

            const filters = {
                available: document.getElementById('filter-available').checked,
                occupied: document.getElementById('filter-occupied').checked,
                reserved: document.getElementById('filter-reserved').checked
            };

            parkingSpots.forEach(spot => {
                if (!filters[spot.status]) return;

                const spotEl = document.createElement('div');
                spotEl.className = `parking-spot ${spot.status} rounded-lg p-4 text-white font-bold text-center`;
                spotEl.innerHTML = `
                    <div class="text-xs opacity-80 mb-1">${spot.section}</div>
                    <div class="text-lg">${spot.id}</div>
                `;
                spotEl.onclick = () => showSpotDetails(spot);
                grid.appendChild(spotEl);
            });
        }

        // Update statistics
        function updateStats() {
            const available = parkingSpots.filter(s => s.status === 'available').length;
            const occupied = parkingSpots.filter(s => s.status === 'occupied').length;
            const reserved = parkingSpots.filter(s => s.status === 'reserved').length;

            document.getElementById('available-count').textContent = available;
            document.getElementById('occupied-count').textContent = occupied;
            document.getElementById('reserved-count').textContent = reserved;
        }

        // Show spot details
        function showSpotDetails(spot) {
            const modal = document.getElementById('modal');
            const title = document.getElementById('modal-title');
            const content = document.getElementById('modal-content');
            const action = document.getElementById('modal-action');

            title.textContent = `Место ${spot.id}`;
            
            const statusText = {
                available: 'Свободно',
                occupied: 'Занято',
                reserved: 'Забронировано'
            };

            const statusColor = {
                available: 'text-green-600',
                occupied: 'text-red-600',
                reserved: 'text-amber-600'
            };

            content.innerHTML = `
                <div class="flex items-center gap-2">
                    <span class="text-gray-600">Статус:</span>
                    <span class="font-semibold ${statusColor[spot.status]}">${statusText[spot.status]}</span>
                </div>
                <div class="flex items-center gap-2">
                    <span class="text-gray-600">Этаж:</span>
                    <span class="font-semibold">${spot.floor}</span>
                </div>
                <div class="flex items-center gap-2">
                    <span class="text-gray-600">Секция:</span>
                    <span class="font-semibold">${spot.section}</span>
                </div>
                <div class="flex items-center gap-2">
                    <span class="text-gray-600">Номер места:</span>
                    <span class="font-semibold">${spot.id}</span>
                </div>
            `;

            if (spot.status === 'available') {
                action.textContent = 'Забронировать';
                action.className = 'flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium';
                action.onclick = () => reserveSpot(spot);
            } else if (spot.status === 'reserved') {
                action.textContent = 'Отменить бронь';
                action.className = 'flex-1 bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition font-medium';
                action.onclick = () => cancelReservation(spot);
            } else {
                action.style.display = 'none';
            }

            modal.classList.remove('hidden');
        }

        // Reserve spot
        function reserveSpot(spot) {
            spot.status = 'reserved';
            renderParkingSpots();
            updateStats();
            closeModal();
            showNotification('Место успешно забронировано! 🎉');
        }

        // Cancel reservation
        function cancelReservation(spot) {
            spot.status = 'available';
            renderParkingSpots();
            updateStats();
            closeModal();
            showNotification('Бронирование отменено');
        }

        // Close modal
        function closeModal() {
            document.getElementById('modal').classList.add('hidden');
        }

        // Find nearest available spot
        function findNearest() {
            const available = parkingSpots.filter(s => s.status === 'available');
            if (available.length === 0) {
                showNotification('К сожалению, свободных мест нет 😔', 'red');
                return;
            }
            const nearest = available[0];
            showSpotDetails(nearest);
        }

        // Refresh spots
        function refreshSpots() {
            initParkingSpots();
            showNotification('Данные обновлены! 🔄');
        }

        // Show notification
        function showNotification(message, color = 'green') {
            const notif = document.createElement('div');
            notif.className = `fixed top-4 right-4 bg-${color}-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in`;
            notif.textContent = message;
            document.body.appendChild(notif);
            setTimeout(() => {
                notif.remove();
            }, 3000);
        }

        // Event listeners for filters
        document.getElementById('filter-available').addEventListener('change', renderParkingSpots);
        document.getElementById('filter-occupied').addEventListener('change', renderParkingSpots);
        document.getElementById('filter-reserved').addEventListener('change', renderParkingSpots);

        // Close modal on outside click
        document.getElementById('modal').addEventListener('click', (e) => {
            if (e.target.id === 'modal') closeModal();
        });

        // Initialize
        initParkingSpots();