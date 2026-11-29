import CaseStudyHeader from "../components/CaseStudyHeader";
import CaseStudySection from "../components/CaseStudySection";
import ChartImage from "../components/ChartImage";
import DataTable from "../components/DataTable";
import Navbar from "../components/Navbar";
import StatPlate from "../components/StatPlate";

import dashboardChurn from "../assets/images/airline-loyalty/dashboard_churn_analysis.png";
import dashboardSegments from "../assets/images/airline-loyalty/dashboard_customer_segments.png";
import dashboardExecutive from "../assets/images/airline-loyalty/dashboard_executive_overview.png";
import churnByProvince from "../assets/images/airline-loyalty/churn_by_province.png";
import churnByTenure from "../assets/images/airline-loyalty/churn_by_tenure.png";
import clvByEducation from "../assets/images/airline-loyalty/clv_by_education_boxplot.png";
import clvByLoyaltyCard from "../assets/images/airline-loyalty/clv_by_loyalty_card_boxplot.png";
import correlationHeatmap from "../assets/images/airline-loyalty/correlation_heatmap.png";
import enrollmentClv from "../assets/images/airline-loyalty/enrollment_clv.png";
import monthlyFlights from "../assets/images/airline-loyalty/monthly_flight_trends.png";
import quarterlyFlights from "../assets/images/airline-loyalty/quarterly_flight_trends.png";
import yoyGrowth from "../assets/images/airline-loyalty/yoy_monthly_growth.png";

const Body = ({ children, className = "" }) => (
  <p className={`text-base text-ink/90 max-w-prose leading-relaxed ${className}`}>
    {children}
  </p>
);

const AirlineLoyaltyCaseStudy = () => {
  return (
    <div className="bg-paper min-h-screen">
      <div className="fixed top-4 right-4 z-50 bg-paper/95 backdrop-blur-sm border border-hairline rounded-xl shadow-sm">
        <Navbar />
      </div>

      <div className="max-w-3xl mx-auto px-6 py-20">
        <CaseStudyHeader
          eyebrow="data analytics case study"
          title="Airline Loyalty Program Analytics"
          tagline="What drives value and churn in an airline loyalty program, and what a 2018 enrollment promotion did and didn't change"
          techStack={["SQL", "SQLite", "Python (pandas, SciPy)", "Power BI"]}
          github="https://github.com/RohanMishra47/airline-loyalty-analytics"
        />

        <CaseStudySection title="The problem">
          <Body className="mb-4">
            Northern Lights Air, a fictitious Canadian airline, ran an
            enrollment promotion between February and April 2018 and wanted to
            know what actually drives customer value and retention in its
            loyalty program, and whether the promotion brought in better
            customers. I framed this as five business questions: what drives
            customer lifetime value (CLV), who is likely to churn, how flight
            activity trends across 2017 and 2018, whether the promotion cohort
            differs from standard enrollments, and which provinces carry the
            most value and risk.
          </Body>
          <Body>
            The data is the Airline Loyalty Program dataset from Maven
            Analytics, which is entirely fictitious: 16,737 members and 391,014
            monthly flight-activity records after cleaning.
          </Body>
        </CaseStudySection>

        <CaseStudySection title="Approach">
          <ol className="space-y-3 text-base text-ink/90 max-w-prose list-decimal list-inside">
            <li>Built a reproducible Python pipeline: ingest the raw CSVs into SQLite, clean them, validate the cleaned tables (row counts, key integrity, expected values), and save the results.</li>
            <li>Documented every cleaning decision. Removed 1,922 exact duplicate rows from flight activity (392,936 down to 391,014), and flagged missing or negative salaries and invalid postal codes, keeping the raw values, instead of imputing anything.</li>
            <li>Tested differences statistically (Kruskal-Wallis and Mann-Whitney U) rather than reading them off a chart, since CLV is heavily right-skewed, and reported medians alongside means.</li>
            <li>Modeled a star schema (a customer-month fact table with customer and calendar dimensions) and built a five-page Power BI dashboard on top of it.</li>
          </ol>
        </CaseStudySection>

        <CaseStudySection title="Key numbers">
          <div>
            <StatPlate number="27.9%" label="Growth in flights in 2018 versus 2017" />
            <StatPlate number="12.35%" label="Of members have cancelled (2,067 of 16,737)" />
            <StatPlate number="31.2%" label="Churn in the first 12 months, versus 2.1% beyond 48 months" />
            <StatPlate number="10.7k vs 6.7k" label="Average CLV of the highest and lowest tiers" />
            <StatPlate number="|r| ≤ 0.02" label="Correlation between CLV and every activity measure" />
          </div>
        </CaseStudySection>

        <CaseStudySection title="Loyalty tier is the only attribute that separates customer value">
          <Body className="mb-4">
            Aurora members have the highest CLV, then Nova, then Star, on both
            mean and median. The differences are statistically significant:
            Kruskal-Wallis across all three tiers gives H = 2,204.9
            (p &lt; 0.001), and a Star versus Nova comparison is significant as
            well. A randomly chosen Nova member has a higher CLV than a
            randomly chosen Star member about 61.5% of the time.
          </Body>
          <DataTable
            headers={["Loyalty card", "Members", "Mean CLV", "Median CLV"]}
            rows={[
              ["Aurora", "3,429", "10,673", "8,140"],
              ["Nova", "5,671", "8,046", "5,799"],
              ["Star", "7,637", "6,742", "4,787"],
            ]}
          />
          <ChartImage
            src={clvByLoyaltyCard}
            alt="Boxplot of customer lifetime value by loyalty card tier, with Aurora's median above Nova's and Star's"
            caption="CLV by loyalty card. The distributions overlap heavily, and every tier contains members with CLV above 70k."
          />
          <Body className="mb-4">
            With roughly 16,700 members, even small differences test as
            significant, so the size of the gap matters more than the p-value.
            Nova's median is about 21% above Star's: meaningful, not dramatic.
            Aurora has the highest average CLV in every province, and Star is
            the largest tier by member count while having the lowest average
            value. The data dictionary lists the tiers in the reverse order of
            the CLV ranking seen here, so I treated the tier names as labels
            and did not assume a hierarchy.
          </Body>
          <Body className="mb-4">
            Everything else I tested showed only modest differences. Average
            CLV ranges from 7.4k to 8.2k across education levels, from 6.77k
            (Yukon) to 8.16k (Quebec) across provinces, and differs by under 1%
            between enrollment types.
          </Body>
          <ChartImage
            src={clvByEducation}
            alt="Boxplot of customer lifetime value by education level showing similar medians across groups"
            caption="CLV by education. Medians are similar across groups; Doctor and Master are small samples."
          />
        </CaseStudySection>

        <CaseStudySection title="CLV doesn't move with activity or salary">
          <Body className="mb-4">
            CLV has an absolute correlation of 0.02 or less with every other
            variable: flights, distance, points, tenure, and salary. That is
            surprising, because CLV is defined as the total invoice value of
            flights a member has booked. It is worth validating the CLV
            definition before using it to prioritize customers, and dollar
            figures built on it are better read as exposure than as forecast
            revenue.
          </Body>
          <ChartImage
            src={correlationHeatmap}
            alt="Correlation matrix of customer metrics showing CLV with near-zero correlation to every other variable"
            caption="Correlation matrix. The active_months row is shown for completeness but not used in any conclusion here, because I haven't audited how that field is defined."
          />
        </CaseStudySection>

        <CaseStudySection title="Churn is a first-year problem">
          <Body className="mb-4">
            Overall, 2,067 of 16,737 members (12.35%) have cancelled. Churn
            falls steeply with tenure: members in their first year churn at
            nearly three times the rate of second-year members, and at about
            fifteen times the rate of members past four years.
          </Body>
          <DataTable
            headers={["Tenure", "Churn rate"]}
            rows={[
              ["0 to 12 months", "31.23%"],
              ["13 to 24 months", "10.86%"],
              ["25 to 48 months", "7.45%"],
              ["49+ months", "2.07%"],
            ]}
          />
          <ChartImage
            src={churnByTenure}
            alt="Bar chart of churn rate by tenure bucket, falling from 31.23% in the first year to 2.07% beyond 48 months"
            caption="Churn rate by tenure bucket."
          />
          <Body className="mb-4">
            One caveat shapes how to read this. For churned members, tenure
            ends at cancellation, so early cancellation produces short tenures
            by construction. The curve shows when churn happens, not that
            tenure protects members.
          </Body>
          <Body>
            Value does not make a member safer either. Churned members had a
            slightly higher average CLV than active ones (8,132 versus 7,969),
            and CLV and salary show essentially no correlation with churn.
            Raw activity totals are lower for churned members, but partly
            because they were observed for less time, so a rate such as
            flights per tenure month would be a cleaner early-warning signal.
          </Body>
        </CaseStudySection>

        <CaseStudySection title="Where churned value sits">
          <Body className="mb-4">
            Churn rates sit between about 10.5% and 15.2% for every province
            except the smallest. Ontario, British Columbia, and Quebec account
            for 77.8% of churned members and 78.4% of churned CLV, so a
            retention point there protects far more value than in a small
            province. Manitoba combines a high churn rate (15.20%) with a
            reasonable sample (658 members), which makes it the clearest
            regional hotspot.
          </Body>
          <DataTable
            headers={["Province", "Members", "Churn rate", "Share of churned CLV"]}
            rows={[
              ["Ontario", "5,404", "12.47%", "32.95%"],
              ["British Columbia", "4,409", "11.84%", "24.88%"],
              ["Quebec", "3,300", "12.52%", "20.61%"],
              ["Manitoba", "658", "15.20%", "5.18%"],
            ]}
          />
          <ChartImage
            src={churnByProvince}
            alt="Horizontal bar chart of churn rate by province, ranging from 10.53% in New Brunswick to 16.67% in Prince Edward Island"
            caption="Churn rate by province. Prince Edward Island's 16.67% rests on 11 churned members out of 66, so I wouldn't read much into its rank."
          />
        </CaseStudySection>

        <CaseStudySection title="Strong seasonality, and a step change in May 2018">
          <Body className="mb-4">
            Flights grew 27.9% in 2018 (285,546 versus 223,262), and 2018 beat
            2017 in every month. Both years peak from June to August, December
            is a secondary peak, and January and February are the troughs.
          </Body>
          <DataTable
            headers={["Quarter", "2017 flights", "2018 flights", "Growth"]}
            rows={[
              ["Q1", "44,818", "46,522", "+3.8%"],
              ["Q2", "57,643", "77,020", "+33.6%"],
              ["Q3", "66,727", "92,778", "+39.0%"],
              ["Q4", "54,074", "69,226", "+28.0%"],
            ]}
          />
          <ChartImage
            src={quarterlyFlights}
            alt="Grouped bar chart comparing quarterly flights in 2017 and 2018"
            caption="Quarterly flights, 2017 versus 2018."
          />
          <ChartImage
            src={monthlyFlights}
            alt="Line chart of monthly flights in 2017 and 2018 with a summer peak and a smaller December peak"
            caption="Monthly flights, 2017 versus 2018."
          />
          <Body className="mb-4">
            The more interesting pattern is when the growth arrived.
            Year-over-year growth was only 1 to 7% from January to April 2018,
            then jumped to 46.3% in May and stayed between 43% and 46% through
            August. That jump starts the month after the promotion window
            closed, which is consistent with the promotion cohort contributing
            to growth. It is a timing association only: the dataset has no
            campaign spend or channel detail, and I haven't yet tested it by
            removing promotion members from the 2018 series.
          </Body>
          <ChartImage
            src={yoyGrowth}
            alt="Bar chart of year-over-year monthly flight growth, low from January to April then jumping to 46.3% in May"
            caption="Year-over-year flight growth by month, 2018 versus 2017."
          />
        </CaseStudySection>

        <CaseStudySection title="Did the 2018 promotion bring in better customers?">
          <Body className="mb-4">
            The promotion was a niche channel: 5.8% of members enrolled through
            it. On value and retention it looks the same as standard
            enrollment, and the cohort flew noticeably more per member.
          </Body>
          <DataTable
            headers={["Metric", "2018 Promotion", "Standard"]}
            rows={[
              ["Share of members", "5.8%", "94.2%"],
              ["Average CLV", "8,047", "7,985"],
              ["Churn rate", "11.84%", "12.38%"],
              ["Average total flights", "46.2", "29.4"],
            ]}
          />
          <ChartImage
            src={enrollmentClv}
            alt="Bar chart of average CLV by enrollment type, 8,047 for the 2018 promotion and 7,985 for standard"
            caption="Average CLV by enrollment type."
          />
          <Body>
            Two cautions apply. The promotion cohort could only be observed
            from 2018 onward, about 11 months at most, while standard members
            have up to 24, so the cohorts are not tenure-matched, and the churn
            comparison isn't like-for-like because first-year churn is the
            highest at any stage. And with no data on what the promotion
            offered, none of this shows that it caused the higher engagement.
          </Body>
        </CaseStudySection>

        <CaseStudySection title="The dashboard">
          <Body className="mb-4">
            The Power BI report has five pages, one for each area of the
            analysis, with slicers for year, province, loyalty card, and
            enrollment type. Three of the pages are shown here.
          </Body>
          <ChartImage
            src={dashboardExecutive}
            alt="Power BI executive overview page with KPI cards for customers, churn, flights, CLV and growth, plus charts by province and loyalty card"
            caption="Executive Overview."
          />
          <ChartImage
            src={dashboardSegments}
            alt="Power BI customer segment and CLV page showing average CLV by loyalty card and education"
            caption="Customer Segment and CLV."
          />
          <ChartImage
            src={dashboardChurn}
            alt="Power BI churn analysis page showing churn rate by tenure, CLV lost by province and churn by enrollment type"
            caption="Churn Analysis."
          />
        </CaseStudySection>

        <CaseStudySection title="Limitations and next steps">
          <ul className="space-y-3 text-base text-ink/90 max-w-prose list-disc list-inside">
            <li>Two years of history limits what can be said about seasonality and long-term retention.</li>
            <li>CLV is historical invoice value, not a forecast, and it is uncorrelated with activity in this data.</li>
            <li>All findings are associations. The promotion and tenure comparisons are not tenure-adjusted.</li>
            <li>The geographic analysis stops at province level; a city-level view was not completed, and Yukon and Prince Edward Island are too small for reliable rates.</li>
            <li>Next, I would build a per-member engagement rate (flights per tenure month), compare promotion and standard members at matched tenure, and recompute 2018 growth without promotion members.</li>
          </ul>
        </CaseStudySection>
      </div>
    </div>
  );
};

export default AirlineLoyaltyCaseStudy;
