const form = document.querySelector('.lead-form');

if (form) {
    const status = form.querySelector('.form-status');
    const submit = form.querySelector('.form-submit');

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        status.textContent = '';
        status.classList.remove('is-error', 'is-success');

        if (!form.reportValidity()) {
            status.textContent = 'Проверьте обязательные поля формы.';
            status.classList.add('is-error');
            return;
        }

        if (form.dataset.staticForm === 'true') {
            status.textContent = 'Это публичная версия для просмотра. Для записи позвоните или напишите во ВКонтакте.';
            status.classList.add('is-success');
            return;
        }

        submit.disabled = true;
        submit.textContent = 'Отправляем заявку...';

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: {
                    'Accept': 'application/json',
                },
            });
            const data = await response.json();

            status.textContent = data.message || 'Заявка обработана.';
            status.classList.add(data.ok ? 'is-success' : 'is-error');

            if (data.ok) {
                form.reset();
            }
        } catch (error) {
            status.textContent = 'Не удалось отправить заявку. Позвоните по телефону или попробуйте позже.';
            status.classList.add('is-error');
        } finally {
            submit.disabled = false;
            submit.textContent = 'Отправить заявку';
        }
    });
}
