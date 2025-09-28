from django.shortcuts import render, redirect
from .forms import CustomUserForm
from django.core.mail import send_mail
from django.utils.html import strip_tags

def user_signup(request):
    submitted = False

    if request.method == 'POST':
        form = CustomUserForm(request.POST)
        if form.is_valid():
            user = form.save()

            subject = 'Welcome to PathMatch!'
            html_message = f"""
            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f4f4; padding: 40px 0;">
            <tr>
                <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" border="0" style="background-color:#ffffff; border-radius:8px; font-family: Arial, sans-serif; box-shadow: 0 4px 12px rgba(0,0,0,0.1); padding: 30px;">
                    <tr>
                    <td align="center" style="padding-bottom: 20px;">
                        <img src="https://i.ibb.co/kXDNrJj/pathmatch-logo.png" alt="PathMatch Logo" width="180" style="display:block;">
                    </td>
                    </tr>
                    <tr>
                    <td style="padding: 0 20px;">
                        <h2 style="color:#333333; margin-bottom: 15px;">Thank you for signing up, {user.name}!</h2>
                        <p style="font-size:16px; color:#555555; line-height:1.6; margin-bottom: 25px;">
                        We’re thrilled to have you on board. By joining us, you're helping make a real difference in the lives of young adults.
                        <br><br>
                        You’ll hear back from us in a few working days — stay tuned!
                        <br><br>
                        This message is from <strong>PathMatch</strong>, <strong>MCR Pathways</strong>.
                        </p>
                        <p style="font-size: 14px; color: #999999; text-align: right;">— The PathMatch Team</p>
                    </td>
                    </tr>
                </table>
                </td>
            </tr>
            </table>
            """
            plain_message = strip_tags(html_message)
            recipient_list = [user.email]

            send_mail(
                subject=subject,
                message=plain_message,
                from_email='pathmatch70@gmail.com', 
                recipient_list=recipient_list,
                html_message=html_message,
                fail_silently=False,
            )

            submitted = True
        return redirect('')
    else:
        form = CustomUserForm()

    return render(request, '', {
        'form': form,
        'submitted': submitted
    })
