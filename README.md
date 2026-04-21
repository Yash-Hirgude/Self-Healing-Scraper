Self Healing Scrapper

Problem: 
Scraping search engines comes with multiple issues like,
- CAPTCHA challenges  
- Anti bot protection   
- Rate limiting  

Which causes most of the scrappers to fail.

Solution:
This project implements a strategy where 3 factors are considered, success rate, failure and cost and depending on that the best scraping strategy is choosed. Also if the strategy fails, a fallback mechanism is implemented which will use the second most effective strategy.

Features:
- Pluggable Scrapers ( we can add any new scrapers if required )
- Dynamic decision making 
- Falls back to alternative strategies
- Learns from past performance

How It Works:
1. System receives a search query
2. Strategies are dynamically ordered based on:
   - Success rate
   - Response time
   - Cost
3. Each strategy is executed in order
4. On success => return results immediately
5. On failure => fallback to next strategy
6. Metrics are recorded and used to optimise future requests

Metrics System:
Tracks:
- Success rate per strategy  
- Average response time  
- Total calls  
