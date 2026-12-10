import unittest
from autonomous import build, translate
def row(title, url):
    return dict(title_original=title,url=url,discovered_at='2026-12-10T12:00:00Z',title_ru=None)
class AutoTests(unittest.TestCase):
    def test_collection_stable(self):
        r=row('GTA 6 Example Collectible Card Set Locations','https://www.powerpyx.com/gta-6-example-collectible-card-set-locations/')
        result=build([r],[])
        self.assertEqual(len(result),1)
        self.assertEqual(build([r],result),result)
        self.assertIn('Точные точки',result[0][5])
    def test_no_rumors_or_unverified_secret(self):
        r=row('GTA 6 Hidden Dragon Easter Egg','https://www.powerpyx.com/gta-6-hidden-dragon-easter-egg/')
        self.assertEqual(build([r],[]),[])
        u=row('GTA 6 Hidden Dragon Easter Egg location guide','https://www.pcgamer.com/test/')
        self.assertEqual(len(build([r,u],[])),1)
        u['title_original']='GTA 6 Hidden Dragon Easter Egg possible theory'
        self.assertEqual(build([r,u],[]),[])
    def test_deterministic_translation(self):
        r=row('GTA 6 Example Collectible Card Set Locations','https://www.powerpyx.com/gta-6-example-collectible-card-set-locations/')
        translate([r]);self.assertTrue(r['title_ru'].startswith('Набор'))
if __name__=='__main__':unittest.main()
