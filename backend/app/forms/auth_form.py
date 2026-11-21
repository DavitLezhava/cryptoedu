from flask_wtf import FlaskForm
from wtforms import StringField, PasswordField, SubmitField, IntegerField, EmailField
from wtforms.validators import DataRequired, Email, Length, EqualTo, Regexp, Optional, NumberRange


class SignupForm(FlaskForm):
    class Meta:
        csrf = False  # JSON API uses token/session auth instead of HTML form CSRF tokens

    name = StringField("Full name", validators=[DataRequired(), Length(min=2, max=50)])
    email = EmailField("Email", validators=[DataRequired(), Email(), Length(max=255)])
    number = StringField(
        "Phone number",
        validators=[
            Optional(),
            Length(max=13),
            Regexp(r"^\+9955\d{8}$", message="Enter a valid Georgian phone number (+9955XXXXXXXX)."),
        ],
    )
    age = IntegerField("Age", validators=[DataRequired(), NumberRange(min=13, max=120)])
    password = PasswordField("Password", validators=[DataRequired(), Length(min=8, max=128)])
    repeat_password = PasswordField(
        "Repeat password",
        validators=[DataRequired(), EqualTo("password", message="Passwords must match.")],
    )
    submit = SubmitField("Create account")


class LoginForm(FlaskForm):
    class Meta:
        csrf = False

    email = EmailField("Email", validators=[DataRequired(), Email()])
    password = PasswordField("Password", validators=[DataRequired()])
    submit = SubmitField("Login")