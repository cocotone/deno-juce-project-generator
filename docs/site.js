(function () {
    var BASE = 'deno run --allow-read --allow-write --allow-run --allow-net --allow-env ' +
        'https://raw.githubusercontent.com/cocotone/deno-juce-project-generator/main/generator/generate.ts';

    var TYPES = {
        plugin: { flag: '', name: 'MyAudioPlugin', dir: './my-audio-plugin' },
        gui: { flag: ' --type gui', name: 'MyApp', dir: './my-app' },
        cli: { flag: ' --type cli', name: 'MyCli', dir: './my-cli' }
    };

    // Project type tabs: rewrite the generate command and the output directory shown elsewhere.
    var cmd = document.getElementById('generate-cmd');
    document.querySelectorAll('.type-tab').forEach(function (tab) {
        tab.addEventListener('click', function () {
            var t = TYPES[tab.dataset.type];
            document.querySelectorAll('.type-tab').forEach(function (other) {
                other.setAttribute('aria-selected', String(other === tab));
            });
            cmd.textContent = BASE + t.flag + ' --name "' + t.name + '" --author "Your Name" --output ' + t.dir + ' --with-git';
            document.querySelectorAll('[data-out-dir]').forEach(function (el) {
                el.textContent = t.dir.replace('./', '');
            });
        });
    });

    // Copy buttons: copy the nearest code block, without "$ " prompts.
    document.querySelectorAll('[data-copy]').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var code = btn.closest('.code-block, .terminal').querySelector('code').cloneNode(true);
            code.querySelectorAll('.prompt').forEach(function (p) { p.remove(); });
            navigator.clipboard.writeText(code.textContent.trim()).then(function () {
                btn.textContent = 'Copied';
                btn.classList.add('copied');
                setTimeout(function () {
                    btn.textContent = 'Copy';
                    btn.classList.remove('copied');
                }, 1500);
            });
        });
    });
})();
