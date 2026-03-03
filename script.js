.{
    caches.open('my-cache').then(function(cache) {
        cache.addAll([
            'index.html',
            'style.css',
            'script.js',
            'image1.jpg',
            'image2.jpg'
        ]);
    }
}