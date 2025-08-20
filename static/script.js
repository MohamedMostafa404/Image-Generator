document.getElementById('imageForm').addEventListener('submit', function (event) {
    event.preventDefault();
    const promptInput = document.getElementById('promptInput').value;

    if (promptInput) {
        document.getElementById('loading').style.display = 'block';
        this.submit();
    } else {
        alert('Please enter a description!');
    }
});
