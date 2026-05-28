const ctx = document.getElementById('moviesChart');

new Chart(ctx, {
    type: 'bar',

    data: {
        labels: [
            'Action',
            'Drama',
            'Sci-Fi',
            'Comedy',
            'Horror'
        ],

        datasets: [{
            label: 'Popular Genres',

            data: [120, 190, 90, 140, 70],

            borderWidth: 1
        }]
    },

    options: {
        responsive: true,

        plugins: {
            legend: {
                labels: {
                    color: 'white'
                }
            }
        },

        scales: {
            y: {
                ticks: {
                    color: 'white'
                }
            },

            x: {
                ticks: {
                    color: 'white'
                }
            }
        }
    }
});
