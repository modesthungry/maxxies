import unittest
from collect import collect
class FeedTests(unittest.TestCase):
    def test_dedup_and_allowlist(self):
        data=b'''<rss><channel>
          <item><title>GTA 6 new secret</title><link>https://www.powerpyx.com/gta-6-egg/?ref=rss</link></item>
          <item><title>GTA VI secret duplicate</title><link>https://www.powerpyx.com/gta-6-egg/</link></item>
          <item><title>GTA 6 unsafe</title><link>https://bad.example/egg</link></item>
          <item><title>Other game</title><link>https://www.powerpyx.com/other/</link></item>
        </channel></rss>'''
        a=collect(data,[],'2026-12-10')
        self.assertEqual(len(a),1)
        self.assertEqual(a[0]['url'],'https://www.powerpyx.com/gta-6-egg/')
        self.assertEqual(a[0]['status'],'pending_review')
        self.assertEqual(collect(data,a,'2026-12-11'),a)
    def test_reject_xml_entities(self):
        with self.assertRaises(ValueError):
            collect(b'<!DOCTYPE test><rss/>', [],'now')
    def test_non_guide_relevant_only(self):
        data=b'<rss><channel><item><title>GTA 6 new secret</title><link>https://www.pcgamer.com/games/gta6-secret/</link></item><item><title>GTA 6 sales</title><link>https://www.pcgamer.com/gta6-sales/</link></item></channel></rss>'
        self.assertEqual(len(collect(data,[],'now','PC Gamer RSS','www.pcgamer.com')),1)
if __name__=='__main__':
    unittest.main()
