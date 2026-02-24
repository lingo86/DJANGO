from allauth.socialaccount.adapter import DefaultSocialAccountAdapter


class UniqueSocialAccountAdapter(DefaultSocialAccountAdapter):
    """
    Sets username equal to email to ensure uniqueness,
    since we only use email-based authentication.
    """

    def populate_user(self, request, sociallogin, data):
        user = super().populate_user(request, sociallogin, data)
        email = data.get('email', '')
        if email:
            user.username = email
        return user
