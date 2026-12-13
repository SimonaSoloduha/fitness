import logging
from datetime import datetime
from django.core.mail import send_mail
from fitness.celery import app
from fitness.settings import EMAIL_HOST_USER
from subscription.models import SubscriptionFitnessVideo
from html import escape


logger = logging.getLogger(__name__)


@app.task
def check_time_subscriptions_finish():
    current_date = datetime.now()
    subscriptions_to_deactivate = SubscriptionFitnessVideo.objects.filter(data_finish__lt=current_date, active=True)
    for subscription in subscriptions_to_deactivate:
        subscription.active = False
        subscription.save()
        # print(subscription)


def get_welcome_email_content(email, password=None, sub_type=None, expire_date_str=""):

    login_url = "https://simonasoloduha.ru/auth/login_fitness"
    slon_img_url = "https://simonasoloduha.ru/static/images/SLON.png"

    # Определяем программу и адрес
    if sub_type == 'type_04':
        program_name = "Марафон"
        section_name = "Все программы"
        link_url = "https://simonasoloduha.ru/video/timetable_marathon/"
        link_label = "Открыть марафон"

    elif sub_type == 'type_05':
        program_name = "Программа"
        section_name = "Все программы"
        link_url = "https://simonasoloduha.ru/video/timetable/"
        link_label = "Открыть программу"

    else:
        program_name = "Программа"
        section_name = "Программы"
        link_url = "https://simonasoloduha.ru/video/timetable/"
        link_label = "Открыть программу"

    subject = "Ваш доступ к тренировкам SIMONA SOLODUHA"

    # Срок доступа
    expiration_text = (
        f"Доступ действует до {expire_date_str}."
        if expire_date_str else ""
    )

    # Текстовая версия письма
    if password:

        message = (
            "Добро пожаловать на сайт SIMONA SOLODUHA!\n\n"
            "Ваши данные для входа:\n\n"
            f"Email: {email}\n"
            f"Пароль: {password}\n\n"
            "Страница входа:\n"
            f"{login_url}\n\n"
            f"{program_name} доступен во вкладке «{section_name}».\n\n"
            "Ссылка на программу:\n"
            f"{link_url}\n\n"
            f"{expiration_text}\n\n"
            "Желаем приятных тренировок и отличных результатов!\n\n"
            "Если возникнут вопросы — пишите. Слоник поможет.\n\n"
            "С уважением,\n"
            "Симона Солодуха и Слон."
        )

    else:

        message = (
            f"Ваша подписка на сайте SIMONA SOLODUHA успешно оформлена!\n\n"
            f"{program_name} доступен во вкладке «{section_name}».\n\n"
            "Ссылка на программу:\n"
            f"{link_url}\n\n"
            f"{expiration_text}\n\n"
            "Желаем приятных тренировок и отличных результатов!\n\n"
            "Если возникнут вопросы — пишите. Слоник поможет.\n\n"
            "С уважением,\n"
            "Симона Солодуха и Слон."
        )

    # Защита динамических данных для HTML
    safe_email = escape(str(email))
    safe_password = escape(str(password)) if password else ""
    safe_expiration = escape(expiration_text)
    safe_program = escape(program_name)
    safe_section = escape(section_name)
    safe_link_label = escape(link_label)

    # Блок данных входа
    credentials_html = ""

    if password:
        credentials_html = f"""
            <div style="margin: 24px 0; padding: 18px 22px;
                        background: #f7f7f5; border-radius: 8px;">
                <p style="margin: 0 0 10px;">
                    <strong>Email:</strong> {safe_email}
                </p>
                <p style="margin: 0;">
                    <strong>Пароль:</strong> {safe_password}
                </p>
            </div>

            <p style="margin: 20px 0 8px;">
                Страница входа:
            </p>

            <p style="margin: 0 0 24px;">
                <a href="{login_url}"
                   style="color: #987747; text-decoration: underline;">
                    Войти на сайт
                </a>
            </p>
        """

        heading = "Добро пожаловать на сайт SIMONA SOLODUHA!"

    else:
        heading = "Ваша подписка успешно оформлена!"

    # HTML-версия письма
    html_message = f"""
    <!DOCTYPE html>
    <html lang="ru">
    <head>
        <meta charset="UTF-8">
    </head>

    <body style="
        margin: 0;
        padding: 30px 15px;
        background: #f7f7f5;
        font-family: Arial, Helvetica, sans-serif;
        color: #333333;
        font-size: 15px;
        line-height: 1.7;
    ">

        <div style="
            max-width: 560px;
            margin: 0 auto;
            padding: 35px;
            background: #ffffff;
            border-radius: 10px;
        ">

            <h2 style="
                margin: 0 0 24px;
                font-size: 21px;
                font-weight: 500;
                color: #252525;
            ">
                {heading}
            </h2>

            {credentials_html}

            <p style="margin: 24px 0 8px;">
                {safe_program} доступен во вкладке
                «{safe_section}».
            </p>

            <p style="margin: 0 0 24px;">
                <a href="{link_url}"
                   style="
                       display: inline-block;
                       color: #987747;
                       font-weight: 600;
                       text-decoration: underline;
                   ">
                    {safe_link_label}
                </a>
            </p>

            <p style="
                margin: 0 0 24px;
                color: #777777;
                font-size: 14px;
            ">
                {safe_expiration}
            </p>

            <p style="margin: 25px 0 10px;">
                Желаем приятных тренировок и отличных результатов!
            </p>

            <p style="margin: 0 0 20px;">
                Если возникнут вопросы — пишите. Слоник поможет.
            </p>

            <div style="margin: 25px 0;">
                <img
                    src="{slon_img_url}"
                    alt="Слоник"
                    style="
                        display: block;
                        max-width: 220px;
                        width: 100%;
                        height: auto;
                        border-radius: 8px;
                    "
                >
            </div>

            <p style="
                margin: 20px 0 0;
                color: #555555;
            ">
                С уважением,<br>
                <strong>Симона Солодуха и Слон.</strong>
            </p>

        </div>

    </body>
    </html>
    """

    return subject, message, html_message
#
# def get_welcome_email_content(email, password=None, sub_type=None, expire_date_str=""):
#     """Вспомогательная функция сборки текста письма и HTML с фото слоника"""
#     if sub_type == 'type_04':
#         link_url = "https://simonasoloduha.ru/video/timetable_marathon/"
#         link_text = f"Марафон доступен по ссылке на вкладке ВСЕ ПРОГРАММЫ: {link_url}"
#     elif sub_type == 'type_05':
#         link_url = "https://simonasoloduha.ru/video/timetable/"
#         link_text = f"Программа доступна по ссылке на вкладке ВСЕ ПРОГРАММЫ {link_url}"
#     else:
#         link_url = "https://simonasoloduha.ru/video/timetable/"
#         link_text = f"Ваша программа доступна по ссылке на вкладке ПРОГРАММЫ: {link_url}"
#
#     # Прямая ссылка на слоника на вашем сервере
#     slon_img_url = "https://simonasoloduha.ru/static/images/SLON.png"
#
#     if password:
#         subject = "Тренировки уже ждут Вас на сайте SIMONA SOLODUHA"
#
#         # Текстовая версия
#         message = (
#             f"Ниже ваши данные для входа на сайт SIMONA SOLODUHA\n\n\n"
#             f"почта: {email}\n"
#             f"пароль: {password}\n\n\n"
#             f"Страница входа: https://simonasoloduha.ru/auth/login_fitness\n\n"
#             f"{link_text}\n\n"
#             f"Доступ на 6 месяцев, до {expire_date_str}\n\n"
#             f"Желаем приятных тренировок и крутых результатов 😘\n\n"
#             f"Если будут вопросы — пишите, Слоник на все ответит\n\n\n"
#             f"C уважением, Симона Солодуха и Слон."
#         )
#
#         # HTML-версия с картинкой
#         html_message = f"""
#         <div style="font-family: Arial, sans-serif; color: #222; line-height: 1.6;">
#             <h2>Ваши данные для входа на сайт SIMONA SOLODUHA</h2>
#             <p><b>почта:</b> {email}<br>
#             <b>пароль:</b> {password}</p>
#             <p><b>Страница входа:</b> <a href="https://simonasoloduha.ru/auth/login_fitness">https://simonasoloduha.ru/auth/login_fitness</a></p>
#             <p><a href="{link_url}">{link_text}</a></p>
#             <p><b>Доступ на год, до:</b> {expire_date_str}</p>
#             f"Желаем приятных тренировок и крутых результатов 😘\n\n"
#             f"Если будут вопросы — пишите, Слоник на все ответит\n\n\n"
#             <div style="margin: 20px 0;">
#                 <img src="{slon_img_url}" alt="Слоник" style="max-width: 280px; height: auto; border-radius: 12px;">
#             </div>
#             <p>C уважением, <b>Симона Солодуха и Слон.</b></p>
#         </div>
#         """
#     else:
#         subject = "Тренировки уже ждут Вас на сайте SIMONA SOLODUHA"
#
#         # Текстовая версия
#         message = (
#             f"Ваша подписка на сайте SIMONA SOLODUHA успешно оформлена!\n\n\n"
#             f"{link_text}\n\n"
#             f"Доступ на год, до {expire_date_str}\n\n"
#             f"Желаем приятных тренировок и крутых результатов 😘\n\n"
#             f"Если будут вопросы — пишите, Слоник на все ответит\n\n\n"
#             f"C уважением, Симона Солодуха и Слон."
#         )
#
#         # HTML-версия с картинкой
#         html_message = f"""
#         <div style="font-family: Arial, sans-serif; color: #222; line-height: 1.6;">
#             <h2>Ваша подписка на сайте SIMONA SOLODUHA успешно оформлена!</h2>
#             <p><a href="{link_url}">{link_text}</a></p>
#             <p><b>Доступ на год, до:</b> {expire_date_str}</p>
#             f"Желаем приятных тренировок и крутых результатов 😘\n\n"
#             f"Если будут вопросы — пишите, Слоник на все ответит\n\n\n"
#             <div style="margin: 20px 0;">
#                 <img src="{slon_img_url}" alt="Слоник" style="max-width: 280px; height: auto; border-radius: 12px;">
#             </div>
#             <p>C уважением, <b>Симона Солодуха и Слон.</b></p>
#         </div>
#         """
#
#     return subject, message, html_message


@app.task(time_limit=30, soft_time_limit=20)
def send_welcome_email_task(email, password=None, sub_type=None, expire_date_str=""):
    """Таск Celery отправки письма о подписке"""

    subject, message, html_message = get_welcome_email_content(email, password, sub_type, expire_date_str)

    mail_sent = send_mail(
        subject=subject,
        message=message,
        from_email=EMAIL_HOST_USER,
        recipient_list=[email],
        fail_silently=False,
        html_message=html_message  # Передаем собранную HTML-структуру с фото
    )

    return mail_sent
