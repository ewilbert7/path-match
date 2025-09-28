from django.db import models
MAX_LENGTH = 256

class User(models.Model):
    name = models.CharField(max_length=MAX_LENGTH,)
    email = models.EmailField(unique=True)
    dob = models.DateField(verbose_name="Date of Birth")

    def __str__(self):
        return self.name

class School(models.Model):
    name = models.CharField(max_length=MAX_LENGTH)
    address = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class Mentee(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    school = models.ForeignKey(School, on_delete=models.CASCADE)
    grade = models.CharField(max_length=10)
    interests = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.name} - {self.school.name}"

class MentorMenteeMatch(models.Model):
    mentor = models.ForeignKey(User, on_delete=models.CASCADE, related_name='mentor_matches')
    mentee = models.ForeignKey(Mentee, on_delete=models.CASCADE, related_name='mentee_matches')
    start_date = models.DateField()
    status = models.CharField(max_length=20, choices=[
        ('active', 'Active'),
        ('completed', 'Completed'),
        ('terminated', 'Terminated')
    ], default='active')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.mentor.name} - {self.mentee.user.name}"

class Scenario(models.Model):
    scenario_id = models.AutoField(primary_key=True)
    scenario = models.CharField(max_length=MAX_LENGTH, blank=False)

    def __str__(self):
        return self.scenario

    def get_option(self):
        return self.options.all()

class Answer(models.Model):
    scenario = models.ForeignKey(Scenario, on_delete=models.CASCADE, related_name="answers")
    option = models.CharField(max_length=MAX_LENGTH)

    def __str__(self):
        return self.option
