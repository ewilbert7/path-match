import os
import django

# os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
# django.setup()

from backend.models import Scenario, Answer 

def populate_scenarios():
    data = {
        "scenarios": [
            {
                "question": "A young person you're mentoring has been skipping school and seems withdrawn. How do you approach the situation during your next meeting?",
                "options": {
                    "The Listener": "You gently ask open-ended questions to create a safe space, allowing them to share when they're ready.",
                    "The Problem-Solver": "You help them identify specific barriers and brainstorm realistic steps they can take to improve attendance.",
                    "The Encourager": "You focus on reminding them of their strengths and future potential, hoping to reignite their motivation.",
                    "The Planner": "You suggest setting small weekly goals together to rebuild structure and accountability."
                }
            },
            {
                "question": "Your mentee has shared a big dream—like becoming a pilot or starting a business—but doubts they're smart enough. What's your response?",
                "options": {
                    "The Empath": "You acknowledge their feelings and share stories of others who've overcome self-doubt.",
                    "The Realist": "You explore the practical steps and qualifications needed, showing how achievable it can be with effort.",
                    "The Cheerleader": "You enthusiastically affirm their ambition and boost their confidence, celebrating their vision.",
                    "The Strategist": "You help them map out a long-term plan with short-term wins to build belief and momentum."
                }
            },
            {
                "question": "Your mentee has been making good progress, but suddenly stops showing up to meetings. What do you do?",
                "options": {
                    "The Supporter": "You write a thoughtful note through the school to let them know you're thinking of them and are there when they're ready.",
                    "The Investigator": "You speak with the school coordinator to see if there's a bigger issue and how you can help.",
                    "The Reflector": "You revisit your past sessions to see if there were any warning signs or shifts in mood you missed.",
                    "The Optimist": "You assume life got in the way and wait patiently for their return, staying positive and ready."
                }
            }
        ]
    }

    Scenario.objects.all().delete()
    Answer.objects.all().delete()

    for idx, entry in enumerate(data['scenarios'], start=1):
        scenario = Scenario.objects.create(
            scenario_id=idx,
            scenario=entry['question']
        )

        answers = [
            Answer(scenario=scenario, option=option_text)
            for role, option_text in entry['options'].items()
        ]
        
        Answer.objects.bulk_create(answers)
        print(f"Added Scenario {idx} with {len(answers)} answers.")

    print("Database successfully populated.")

# if __name__ == "__main__":
populate_scenarios()