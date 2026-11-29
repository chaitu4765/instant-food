from pathlib import Path
import json
r=Path(__file__).resolve().parent.parent
def intro(title,serif,body):return dict(kind='intro',title=title,serif=serif,body=body)
def media(mode,**kw):return dict(kind='media',mode=mode,**kw)
def narrative(title,body):return dict(kind='narrative',title=title,body=body)
def statement(title,serif):return dict(kind='statement',title=title,serif=serif)
scenes=[
intro('THE NEXT CHAPTER OF','EVERYDAY FOOD','The first crisp dosa. A samosa split over chai. A bowl of curd rice at the end of a long day. Familiar food has a way of bringing us back to the moments that matter.\n\nManna Foods is a small food business concept built around those everyday favourites. Breakfast batters, teatime snacks and dairy, with a little less preparation and a little more time at the table.'),
media('covers',heading='THE EVERYDAY EDIT',caption='Breakfast. Teatime. Every day.'),
media('wordmark',image=1,heading='manna foods',caption='A taste of home, wherever the day takes you.'),
media('type',accent='#f59371',heading='GOOD FOOD'),
narrative('FAMILIAR FOOD. A FRESH CHAPTER.','Some things never need reinventing. The comfort of a favourite breakfast. The joy of something crisp with your evening tea. The everyday ingredients that make a kitchen feel like home.\n\nOur idea is to make those small rituals a little easier to begin.'),
media('collage',accent='#f59371',caption='There is always room for one more.'),
media('wordmark',image=0,heading='time to share',caption='For the good moments in between.'),
narrative('MADE FOR YOUR TABLE.','From the breakfast rush to the slower pace of Sunday lunch, good food fits into real life. Our range brings together batters, snacks and dairy so you can find the starting point for your next meal.\n\nAsk us about pack sizes, ingredients and availability. We would love to help you choose.'),
media('type',accent='#a9bda1',heading='A TASTE OF HOME'),
media('screen',heading='BREAKFAST IS A RITUAL.',caption='A crisp beginning to a very good day.',image=3,accent='#d5c777'),
media('wall',caption='Everyday food, full of character.'),
statement('A LITTLE LESS PREP.','A LOT MORE FLAVOUR.'),
media('covers',image=1,caption='The teatime edit.'),
narrative('THE EVERYDAY COLLECTION.','One batter, two breakfast favourites. A hot snack for the evening. A spoonful of curd alongside lunch. Simple possibilities for the food you already love.\n\nExplore the collection and tell us what is on your mind. Product enquiries and shop conversations begin the same way: with a hello.'),
media('screen',heading='THE BREAKFAST EDIT.',caption='Steam soft idlis or spread a golden dosa.',image=3,accent='#ece4da'),
media('screen',heading='SAVE ROOM FOR TEATIME.',caption='A little chutney. A cup of chai. A little more time together.',image=0,accent='#f59371'),
narrative('LITTLE MOMENTS. BIG APPETITES.','The best food memories are often the smallest. A second helping. A shared plate. The last samosa that everyone insists someone else should have.\n\nWe are building Manna around those moments, with familiar favourites that belong on an everyday table.'),
media('collage',accent='#a9bda1',caption='A little more room for the moments around food.'),
narrative('REDISCOVER A FAVOURITE.','Breakfast, teatime, or something for every day. Turn through the collection and find the food that feels right for your table.'),
media('deck',caption='Find your favourite.'),
media('wall',image=2,accent='#d6b7cb',caption='Different days. The same comforting favourites.'),
media('covers',image=2,caption='The everyday essentials.'),
media('screen',heading='THE SIMPLE THINGS.',caption='For curd rice, a cooling raita, or a spoonful alongside lunch.',image=2,accent='#a9bda1'),
dict(kind='products'),
statement('GOOD FOOD BRINGS US','A LITTLE CLOSER.'),
dict(kind='ending',body='That is the feeling behind Manna Foods. A small food business concept, a familiar Indian food collection, and a simple invitation to make a little more time for the food you love.\n\nPlanning breakfast, stocking your shop, or just curious? Something good starts with a hello.'),
media('next',image=1,caption='Something good starts here.')]
(r/'src/editorial-scenes.json').write_text(json.dumps(scenes,indent=2),encoding='utf-8')
p=r/'src/editorial-home.tsx';s=p.read_text(encoding='utf-8').replace("import OpeningHero from '../components/ui/opening-hero'","import FoodHero from '../components/ui/food-hero'").replace('<OpeningHero/>','<FoodHero/>').replace('id="about" className="wax-intro"','className="wax-intro"')
s=s.replace("([6,8,14,15,20,21].includes(i)?'wax-media-optional ':'')+",'')
p.write_text(s,encoding='utf-8')
p=r/'components/ui/food-hero.tsx';s=p.read_text(encoding='utf-8').replace("e.key==='ArrowRight'?1:-1)}} onPointerDown","e.key==='ArrowRight'?1:-1)}}} onPointerDown")
p.write_text(s,encoding='utf-8')
