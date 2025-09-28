from google import genai
from dotenv import load_dotenv
import os
import json

load_dotenv()


API_KEY = "AIzaSyBY8rg0GBtHk7SfSDe2aZOV0ZYKTKAgtaY"

client = genai.Client(api_key=API_KEY)


def generate_feedback():
    EXAMPLE_RESPOSNE = """{
        'good': 'Creating a safe space with open-ended questions to encourage sharing, acknowledging feelings and sharing relatable stories, and showing continued support with a thoughtful note are all excellent strategies.',
        'improve': 'Consider proactively addressing potential barriers or underlying issues by also offering resources or practical assistance, and explicitly stating your belief in their capabilities. For example, instead of just sharing stories, you could also help them research pilot training programs or connect them with entrepreneurs.'
    }"""

    response = client.models.generate_content(
        model="gemini-2.0-flash", 
        contents=f"""I will give you scenarious and 
        i would like you to tell me what are the good and thinsg the person could improve on based on the scenarious.
        A young person you're mentoring has been skipping school and seems withdrawn. How do you approach the situation during your next meeting?:You gently ask open-ended questions to create a safe space, allowing them to share when they're ready.,
        Your mentee has shared a big dream—like becoming a pilot or starting a business—but doubts they're smart enough. What's your response?:You acknowledge their feelings and share stories of others who've overcome self-doubt.,
        Your mentee has been making good progress, but suddenly stops showing up to meetings. What do you do?: You write a thoughtful note through the school to let them know you're thinking of them and are there when they're ready.
        JUST PROVIDE ME A RESPONDE AND NOTHING ELSE HERE IS THE FORMAT EXAMPLE IN JSON but just for 1 in total so just JUST HAVE IT AS JSON E.G LIKE THIS {EXAMPLE_RESPOSNE} DON'T INCLUDE THIS```json 'You are really good at xyz But for when you meet your young person maybe you could try and work on xyz' xyz being things that the person has done well in or could imporve on """
    )
    current_reponse = response.text
    current_reponse_v2 = eval(current_reponse[7:-4])

    print(current_reponse_v2['good'])
    print("\n")
    print(current_reponse_v2['improve'])

def generate_mentor_profile():

    response = client.models.generate_content(
        model="gemini-2.0-flash", 
        contents=f"""We are making a mentor profile for MCR Pathways based on answers given in the sign-up form. I want you return a mentor profile in a JSON format with the following attributes
        1. Top 5 Interests 2.Personality Summary (not more than 20 chars) 3. Background Summary (not more than 20 chars) 4. Motivation for becoming a mentor (not more than 20 chars). The form entries are as follows:
        """
    )

    print(response)


