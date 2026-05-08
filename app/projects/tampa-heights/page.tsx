'use client'

import React from 'react';
import { 
    Box, 
    Typography, 
    Container, 
    Button,
    Chip,
    Fab
} from '@mui/material';
import { motion } from 'framer-motion';
import { useYogaTheme } from '../../_components/theme-provider';
import Link from 'next/link';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArticleIcon from '@mui/icons-material/Article';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

interface StorySectionProps {
    title: string
    subtitle?: string
    content: string 
    backgroundColor?: string
    children?: React.ReactNode
}

const StorySection: React.FC<StorySectionProps> = ({ 
    title, 
    subtitle, 
    content, 
    backgroundColor, 
    children
}) => (
    <Box
        sx={{
            position: 'relative',
            py: { xs: 8, md: 12 },
            backgroundColor: backgroundColor || '#1a202c',
        }}
    >
        <Container 
            maxWidth={false} 
            sx={{ 
                position: 'relative', 
                zIndex: 2,
                py: { xs: 1, md: 2 },
                maxWidth: { xs: '92vw', md: '88vw', lg: '75vw' },
                mx: 'auto'
            }}
        >
            <Box
                component={motion.div}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                sx={{
                    backdropFilter: 'blur(10px)',
                }}
            >
                {subtitle && (
                    <Chip
                        label={subtitle}
                        sx={{
                            mb: 1,
                            backgroundColor: 'rgba(255, 255, 255, 0.1)',
                            color: 'white',
                            fontWeight: 600,
                        }}
                    />
                )}
                
                <Typography
                    variant="h2"
                    sx={{
                        fontSize: { xs: '2.5rem', md: '3.5rem' },
                        fontWeight: 800,
                        mb: 1,
                        color: 'white',
                        textShadow: '1px 1px 3px rgba(0, 0, 0, 0.7)',
                        justifyContent: 'center',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        textAlign: 'center',
                    }}
                >
                    {title}
                </Typography>
                
                <Typography
                    variant="body1"
                    component="div"
                    sx={{
                        fontSize: { xs: '1.1rem', md: '1.25rem' },
                        lineHeight: 1.7,
                        color: 'rgba(255, 255, 255, 0.9)',
                        whiteSpace: 'normal',
                        overflowWrap: 'anywhere',
                        wordBreak: 'break-word',
                        '& br': { lineHeight: 1 },
                        '& pre': { 
                            fontFamily: 'inherit',
                            fontSize: 'inherit',
                            color: 'inherit',
                            margin: 0,
                            whiteSpace: 'normal'
                        }
                    }}
                    dangerouslySetInnerHTML={{ __html: content }}
                />
                
                {children}
            </Box>
        </Container>
    </Box>
);

const TampaHeightsProject: React.FC = () => {
    const { colors } = useYogaTheme();

    return (
        <Box sx={{ position: 'relative' }}>
            {/* Back Button - Fixed */}
            <Link href="/projects" style={{ textDecoration: 'none' }}>
                <Button
                    startIcon={<ArrowBackIcon />}
                    sx={{
                        position: 'fixed',
                        top: 20,
                        left: 20,
                        zIndex: 1000,
                        backgroundColor: 'rgba(255, 255, 255, 0.9)',
                        backdropFilter: 'blur(10px)',
                        color: colors.text.primary,
                        px: 3,
                        py: 1,
                        borderRadius: '50px',
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                        '&:hover': {
                            backgroundColor: 'rgba(255, 255, 255, 1)'
                        }
                    }}
                >
                    Back to Projects
                </Button>
            </Link>

            {/* Hero Section */}
            <Box
                sx={{
                    height: '100vh',
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: `linear-gradient(135deg, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.4)), url('/static/images/HeightsMarket.webp')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'fixed'
                }}
            >
                <Container maxWidth="md" sx={{ textAlign: 'center', zIndex: 2 }}>
                    <Box
                        component={motion.div}
                        initial={{ opacity: 0, y: 60 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                    >
                        <Typography
                            variant="h1"
                            sx={{
                                fontSize: { xs: '3rem', sm: '4rem', md: '5rem' },
                                fontWeight: 900,
                                color: 'white',
                                mb: 3,
                                textShadow: '2px 2px 4px rgba(0, 0, 0, 0.8)',
                                letterSpacing: '-0.02em'
                            }}
                        >
                            Tampa Heights
                        </Typography>
                        
                        <Typography
                            variant="h4"
                            sx={{
                                fontSize: { xs: '1.5rem', md: '2rem' },
                                color: 'rgba(255, 255, 255, 0.9)',
                                fontWeight: 400,
                                mb: 6,
                                mx: 'auto'
                            }}
                        >
                            Past, Present, and Future
                        </Typography>

                        <Typography
                            variant="h6"
                            sx={{
                                color: 'rgba(255, 255, 255, 0.8)',
                                fontWeight: 300,
                                mb: 8,
                                mx: 'auto',
                            }}
                        >
                            From Tampa&apos;s first streetcar suburb to modern waterfront revitalization
                        </Typography>
                    </Box>
                </Container>

                {/* Scroll Down Indicator */}
                <Fab
                    sx={{
                        position: 'absolute',
                        bottom: 30,
                        left: '50%',
                        transform: 'translateX(-50%)',
                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(10px)',
                        '&:hover': {
                            backgroundColor: 'rgba(255, 255, 255, 0.2)'
                        }
                    }}
                >
                    <KeyboardArrowDownIcon sx={{ color: 'white' }} />
                </Fab>
            </Box>

            {/* Story Sections */}
            <StorySection
                title="The Past, Present, and Future of Tampa Heights"
                content="       As one of the city’s first suburbs, Tampa Heights offers a compelling case study of urban transformation, having been shaped throughout the decades by shifting planning paradigms. From its founding as a streetcar suburb in the 1880s (History - Early Settlers), the neighborhood developed into a coveted residential area prized for its geographic location and distinct in its built form (Leonard, 2018). However, like many neighborhoods in the United States, the rich history of Tampa Heights is marred by a period of significant disinvestment and decline. Pointedly a consequence of the rise of the automobile, decentralization, and urban renewal. In recent years, another shift has occurred which has seen substantial revitalization in the area, in part due to waterfront redevelopment initiatives such as Water Works Park and its integration with the greater Tampa Riverwalk. These changes have altered not just the physical landscape of the neighborhood, but the social landscape as well. This project examines the past, present, and future of Tampa Heights, contextualizing it within the broader landscape of planning theory and history."
                backgroundColor="#1a202c"
            />

            <StorySection
                title="Introduction to the Historical Context"
                content="       The development of Tampa Heights is representative of the broader transformation across American cities in the late nineteenth century - a time marked by rapid urbanization, industrial growth, and technological innovation. At the neighborhood’s formation, the city was undergoing rapid change. Once a sleepy port town isolated in Florida’s great frontier, with a population of only 796 in 1870 (Long, 1971), Tampa began to experience vigorous growth beginning in the 1880s. Thanks to evolutions at the local level and reverberations of state and federal trends, by 1900 the population had ballooned to 26,000 (Ricci, 1979). Occurring prior to the formalization of the urban planning profession, development patterns throughout this expansion were largely shaped by private investors, transportation advancements and infrastructure, and early public health concerns. These key factors were reflective of national patterns which reshaped urban form. In this context, the invention and expansion of the streetcar along with early suburbanization played a critical role in structuring how and where cities grew."
                backgroundColor="#2d3748"
            />

            <StorySection
                title="The Streetcar"
                content="       The wave of urban growth that swept American cities like Tampa in the late 1800s and early 1900s was largely triggered by the invention of the electric streetcar which allowed residential construction to begin spilling into formerly rural areas. Prior to its invention and adoption, even the largest urban areas were confined to a “walking city” of just a few miles across, with the majority of city dwellers traveling by foot (Scott, 2017). Born in 1887, the electric streetcar fundamentally altered urban form. According to a 1985 book by Kenneth T. Jackson, “by 1893, over 60% of the nation’s 12,000 miles of streetcar tracks had been converted to electric power, and by 1902 this share had risen to 98%” (Scott, 2017). By removing the constraint of foot or animal travel, the electric streetcar effectively doubled the distance commuters could live from a central business district while maintaining the same travel time (Scott, 2017). This allowed for the expansion of residential boundaries, which residents eagerly embraced as a way to escape the clamour of increasingly crowded downtowns often riddled with disease and crime (Kane, 2018). Areas previously inaccessible became desirable and well connected thanks to this innovation in transportation; producing linear patterns of urban expansion, this gave rise to the “streetcar suburb”, a defining feature of early suburbanization in the United States."
                backgroundColor="#1e293b"
            />

            <StorySection
                title="Development Patterns / Early Suburbanization"
                content="       While suburbanization is often synonymous with the sprawling growth of the post-World War II period, the first wave varied greatly in both form and function. Enabled by the advent of the electric streetcar, early suburbs were compact, gridded, and in close proximity to transit lines. Development in these streetcar suburbs was guided by private interests, with electric companies influencing expansion patterns and even the transportation needs of communities (Kane, 2018), and private developers simultaneously influencing the building of transit lines to connect new building lots to central business districts (Fischel, 2004); neighborhood growth was shaped by market forces, land availability, and proximity to transportation infrastructure. This led to a distinctive built environment, characterized by single family homes with modest lot sizes and walkable street networks. Akin to later auto-centric suburbs, streetcar suburbs offered exclusivity and reprieve from city centers, however they maintained physical and functional connectivity to urban cores."
                backgroundColor="#374151"
            />

            <StorySection
                title="Planning Frameworks"
                content="       In the pre planning profession era of the late nineteenth century, two key frameworks shaped development - the absence of formal zoning regulation and the rise of sanitary reform movements. While there is apparent orderliness about streetcar era development, urban form was shaped primarily by market forces, private covenants, and informal planning practices rather than codified regulatory frameworks. Construction of neighborhoods was undertaken by a fragmented, decentralized building industry, in which individual developers built and marketed tracts of homes (Fischel, 2004). These private interests had considerable control over neighborhood layouts and land use. Despite a lack of zoning, tracts were often developed with uniform standards, creating income-homogenous neighborhoods. As Fischel observes, private covenants were used in lieu of zoning during this period, however they typically applied only to the original subdividers' parcel; homeowners and homebuilders often relied on informal agreements and mutual understandings to enforce the patterns that zoning later dictated (Fischel, 2004). As a result, the spatial organization of early suburban form reflects the influence of accessibility and economic opportunity rather than coordinated public planning efforts, and city growth was virtually unconstrained except by market forces (Peterson, 1979).
                <br /> 
                <span>   </span>Also at its peak during the 1880s was the sanitary reform movement, which played a significant role in reshaping urban development. As cities rapidly industrialized and their densities increased, consciousness grew around overcrowding, inadequate waste disposal, and the spread of infectious disease. In Tampa specifically, Yellow Fever was rampant during this period. Reformers increasingly linked disease and death with unsanitary conditions, and began to demand restructuring of the physical elements of urban life. During this era in which the planning profession did not yet exist in the United States, sanitary reformers effectively functioned as city planners in that they advocated for systemic, large-scale reshaping of cities (Peterson, 1979). Their efforts led to constraints on building and improvements in infrastructure such as sewer systems, drainage, and access to clean water. These new understandings of environmental health, along with the subsequent infrastructure improvements, made possible the construction of the suburbs, and also reinforced their desirability. Perceptions of early suburbs as healthier due to their geographic locations and lower densities underpinned demand for residential districts in outlying areas. Sanitary reform operated alongside market forces and transportation innovations as an informal planning framework, shaping both the physical expansion of the city and the social desirability of emerging suburban neighborhoods."
                backgroundColor="#1f2937"
            />

            <StorySection
                title="Past: Formation and Decline of Tampa Heights"
                content="
                <style>
                    .th-nebraska-wrap {
                        display: block;
                        margin: 20px 0;
                    }

                    .th-nebraska-img {
                        display: block;
                        width: 100%;
                        max-width: 900px;
                        height: auto;
                        border-radius: 8px;
                        margin: 0 0 20px 0;
                    }

                    @media (min-width: 1200px) {
                        .th-nebraska-wrap {
                            display: grid;
                            grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
                            gap: 20px;
                            align-items: center;
                            width: 100%;
                            margin-left: 0;
                        }

                        .th-nebraska-img {
                            max-width: 100%;
                            margin: 0;
                        }
                    }
                </style>
                <div class='th-nebraska-wrap'>
                    <div>
                        <img class='th-nebraska-img' src='/static/images/Nebraska.jpg' alt='Nebraska Avenue in Tampa Heights, 1910' />
                        <div style='font-style:italic;'>Streetcar and automobile traffic on Nebraska Avenue at intersection of Buffalo Avenue (Brothers, 1925)</div>
                    </div>
                    <div style='font-size:inherit;line-height:inherit;'>        In 1883, the economic boom gave rise to Tampa Heights, the city’s first “streetcar suburb”. The neighborhood lies directly north of downtown, boundaried by Martin Luther King Jr. Boulevard on the north, North Boulevard and the Hillsborough River on the west, Nebraska Avenue on the east, and Scott and Cass Streets on the south (Tampa, 2003). Its initial development and rise to prominence were made possible by the application and expansion of Tampa’s streetcar lines. During Tampa’s period of rapid growth (fueled by cigar factories, an active port, and a phosphate industry), bringing the streetcar to the city was a profitable decision which required minimal deliberation. Predating the electric streetcar, the first street railway system in Tampa began in 1885, followed closely by the birth of the electric streetcar in 1887 (Kane, 2018). While prominent businessmen were already beginning to call Tampa Heights home, the development of the Tampa Street Railway Company trolley to Sixth and Central Avenues in 1886 made the area an even more convenient locality for successful entrepreneurs (Leonard, 2018). Located just north of downtown, “the Heights” offered residents an escape from the grit and bustle of the urban core, and depended on these new transportation technologies to connect them to work, school, shopping, and recreation (Kane, 2018). The transit network continued to grow, eventually boasting 53 miles of track and 11 routes, crisscrossing most of the city (Scheib, 2012). By the neighborhood’s zenith in the 1920s, residents had direct access to an extensive streetcar network, connecting it to other key areas of the time including Ybor City and Sulfur Springs, and effectively integrating Tampa Heights into the broader urban web (Leonard, 2018).</div>
                </div>
                <style>
                    .th-streetcars-wrap {
                        display: block;
                        margin-top: 20px;
                    }

                    .th-streetcars-img {
                        display: block;
                        width: 100%;
                        max-width: 900px;
                        height: auto;
                        border-radius: 8px;
                        margin: 0 0 20px 0;
                    }

                    @media (min-width: 1200px) {
                        .th-streetcars-wrap {
                            display: grid;
                            grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
                            gap: 20px;
                            align-items: center;
                            width: 100%;
                            margin-left: 0;
                        }

                        .th-streetcars-img {
                            max-width: 100%;
                            margin-top: 0;
                        }
                    }
                </style>
                <div class='th-streetcars-wrap'>
                    <div style='font-size:inherit;line-height:inherit;'>        Tampa Heights’ geographic location also offered perceived health benefits during a time in which public health concerns were rising to the forefront. Specifically, the yellow fever epidemic of 1887 drove even more people to move to the area. Its elevation in relation to much of the city’s developed area convinced residents that these uplands were a healthier place to reside and raise families (Leonard, 2018). During a period when understanding of sanitation and infectious disease was just emerging, the Heights offered a perception of greater safety not just due to its elevation, but also its distance from the urban core. This aligned with broader sanitation reform notions and helped to attract upper-income residents seeking separation from downtown, making it an ideal location for the city’s business and professional leaders.
                    <br /> 
	            <span>   </span>The distinct built form of Tampa Heights is reflective of early development patterns influenced by the institution of transit, residential preferences, and private interests. With the absence of formal planning, the neighborhood was primarily of small subdivisions, established by original homesteaders or developers, with most of the homes being constructed by individual contractors (Leonard, 2018). Its compact, gridded nature was tied to the necessity of proximity to transit lines. Initial construction in the neighborhood was characterized by ornate Victorian and neo-colonial style homes, symbolic of the affluence and prestige of the new residential district. As the neighborhood continued to grow into the early twentieth century, introduction of the bungalow opened the area to Tampa’s middle income families, satisfying suburban aspiration by offering a desirable, yet affordable housing mode. Between 1910 and 1930, approximately four thousand bungalows were built in the finest sections of Tampa’s suburbs (Ricci, 1979). For Tampa Heights, this marked a shift in the architectural and social landscape as it enabled greater access for middle-class families and defined the recognizable neighborhood character.</div>
                    <div>
                        <img class='th-streetcars-img' src='/static/images/Streetcars.jpg' alt='Streetcars in Tampa Heights' />
                        <div style='font-style:italic;'>Two images of people standing near streetcars in Tampa Heights (Brothers, 1900)</div>
                    </div>
                </div>

                <div style='text-align: center; margin-top: 24px;'>
                    <div style='width: 70vw; max-width: none; margin-left: calc(50% - 35vw); justify-content: center; display: flex; flex-direction: column; align-items: center;'>
                        <img src='/static/images/Seventh.webp' alt='Seventh Avenue, Tampa Heights, Tampa, 1910' style='width: 100%; height: auto; border-radius: 8px; margin-bottom: 16px; display: block; margin-top: 60px;' />
                        <div style='font-style: italic; color: rgba(255, 255, 255, 0.8);'>Seventh Avenue, Tampa Heights, Tampa (Dunn, 1910)</div>
                    </div>
                </div>

                <style>
                    .th-east-frances-wrap {
                        display: block;
                        margin: 40px 0 20px;
                    }

                    .th-east-frances-img {
                        display: block;
                        width: 100%;
                        max-width: 900px;
                        height: auto;
                        border-radius: 8px;
                        margin: 0 0 20px 0;
                    }

                    @media (min-width: 1200px) {
                        .th-east-frances-wrap {
                            display: grid;
                            grid-template-columns: minmax(0, 0.95fr) minmax(0, 1fr);
                            gap: 40px;
                            align-items: center;
                            width: 100%;
                            margin-left: 0;
                        }

                        .th-east-frances-img {
                            max-width: 100%;
                            margin: 0;
                        }
                    }
                </style>
                <div class='th-east-frances-wrap'>
                    <div>
                        <img class='th-east-frances-img' src='/static/images/EastFrances.jpg' alt='East Frances Avenue in Tampa Heights' />
                        <div style='font-style:italic;'>A Chalifaux residence, 205 East Frances Avenue (Brothers, 1921)</div>
                    </div>
                    <div style='font-size:inherit;line-height:inherit;'>        While the neighborhood enjoyed considerable prestige through the 1920s, by the 1930s the Heights began to see decline as the popularization of the automobile pushed the development of Florida and Nebraska Avenues “as commercial arteries for traffic headed for the central business region” (Leonard, 2018). Tampa Heights was deeply intertwined with the health of the city’s trolley system, with both reaching their peak in the 1920s and hitting decline after World War II (Kane, 2018); the fall of the streetcar signaled the first wave of disinvestment in Tampa Heights. As the automobile rose to prominence, the streetcar lost support from business and political leadership, while federal and state governments began funding road building projects (Scheib, 2012). After six years of trying to sell the city’s streetcar lines, in April of 1946, Tampa Electric Company made the announcement that streetcar operation would discontinue. On August 3 of that year the last of Tampa’s 168 streetcars exited service to be stored in the trolley barn along the Hillsborough River in Tampa Heights (Kane, 2018). No longer anchored by the reliable and direct transit connections of the trolley system, Tampa Heights lost a key competitive advantage that had initially driven its development and desirability. As transit infrastructure was removed, and roadways through the neighborhood widened, Tampa Heights became increasingly vulnerable to the impacts of the automobile. Given this ability to travel greater distances with speed and ease, newer developments became more accessible and attractive, leaving Tampa Heights a less desirable locality as people and capital moved outward. The dismantling of the streetcar system marked not only the end of an era of transit-oriented growth, but also the beginning of a longer trajectory of decline for the Heights.</div>
                </div>
                <style>
                    .th-columbus-wrap {
                        display: block;
                        margin: 40px 0 20px;
                    }

                    .th-columbus-img {
                        display: block;
                        width: 100%;
                        max-width: 900px;
                        height: auto;
                        border-radius: 8px;
                        margin: 20px 0;
                    }

                    @media (min-width: 1200px) {
                        .th-columbus-wrap {
                            display: grid;
                            grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
                            gap: 20px;
                            align-items: center;
                            width: 100%;
                            margin-left: 0;
                        }

                        .th-columbus-img {
                            max-width: 100%;
                            margin-top: 0;
                        }
                    }
                </style>
                <div class='th-columbus-wrap'>
                    <div style='font-size:inherit;line-height:inherit;'>        Succeeding the fall of the streetcar, suburban growth patterns catalyzed by the automobile further encouraged an exodus from Tampa Heights with its close proximity to the central business district (CBD). Following World War II, federal policies and investments - including the Interstate Highway Act and mortgage financing programs - facilitated outward growth while disincentivizing reinvestment in older urban neighborhoods. In Tampa, this shift enabled and encouraged the redirection of population to suburban areas further from the city center. Emerging developments like Interbay and Davis Islands offered newer homes with modern conveniences (Leonard, 2018). As a result, the locational advantages that once contributed to Tampa Heights’ desirability and popularity began to diminish, with its location near the CBD being a core component of its eventual status as a deteriorating inner core district. These changes to the urban landscape were accompanied by significant population shifts as middle- and upper-income residents relocated to newer suburban areas, leaving Tampa Heights behind.
                    <span><br />   </span>     This trajectory of disinvestment was further exacerbated by the impacts of urban renewal policies in the mid-twentieth century. Initiated by Title I of the Housing Act of 1949, urban renewal aimed to clear, rebuild, and redevelop urban “slums”, and granted cities the power of eminent domain to remove urban areas deemed “blighted” (Lang & Sohmer, 2000). In 1950s and 1960s Tampa, these efforts were driven by a combination of federal funding incentives and local priorities centered on economic growth and modernization, targeting older centrally located neighborhoods and de-prioritizing the needs of existing residents (Kerstein, 1997). While Tampa Heights was not the singular focus of these large-scale clearance projects to the extent that areas such as Central Avenue and Ybor City were, the impacts were felt thanks to its proximity, aging housing stock, and aging population. As Leonard (2018) points out, “The predominantly elderly population of the Heights began to be replaced in the 1950s with younger, low-income families, many from the nearby housing projects or displaced by urban renewal in Ybor City”.</div>
                    <div>
                        <img class='th-columbus-img' src='/static/images/Columbus.jpg' alt='Columbus Drive in Tampa Heights' />
                        <div style='font-style:italic;'>Streetcar tracks being torn up on 21st Street near Columbus Drive (Brothers, 1953)</div>
                    </div>
                </div>
                <br /> 
	            <span>   </span>Urban renewal reinforced patterns of displacement and inequality that had already begun to take shape through decentralization and suburbanization. Although the claimed intent was to radically rehabilitate American cities, urban renewal failed to deliver, clearing far more housing units than were rebuilt. Rather than investing in the rehabilitation of existing housing stock, renewal efforts overwhelmingly favored clearance and large-scale redevelopment, which disproportionately affected lower-income and minority communities, often displacing residents without providing adequate relocation options (Kerstein, 1997). An example of this is Tampa’s 1957 project intended to clear and repurpose areas of Ybor City, which resulted in the doubling of rent in the surrounding area, forcing relocation (Grove, 2024). Tampa Heights absorbed many of these secondary impacts (housing pressure and population displacement); as surrounding neighborhoods were razed or disrupted, Tampa Heights experienced further shifts towards disinvestment. By 1960 lower Tampa Heights had one of the lowest percentages of homeownership in the city, with many of the stately homes having been purchased by investors and turned into rental units aimed at profitability (Leonard, 2018). At the same time, redeveloped land was frequently converted to institutional or commercial uses, disrupting the continuity of established neighborhoods and weakening the surrounding urban fabric (Kerstein, 1997). Also detrimental to Tampa Heights was the construction of I-275, which disrupted the historic grid and the neighborhood’s connection to Ybor City. This contributed to further population decline with many homes falling into disrepair and businesses moving outward to areas of newer development and profitability (History - Early Settlers). Essentially, urban renewal served to intensify ongoing structural changes and deepen inequality, and contributed to the continued devalueing of inner-core neighborhoods like Tampa Heights.
                <br /> 
	            <span>   </span>The trajectory of Tampa Heights is not fully unique to the neighborhood, but mirrors a pattern that planners and the like once considered typical. Understood through Hoyt’s sector model, which conceptualizes urban growth as occurring in sectors radiating from the urban core, high-income residential areas move outward along fast routes, while low-income housing remains near industrial areas. This is evidenced in the history of Tampa Heights as the once desirable neighborhood experienced high-income households relocating outwards. Importantly, planning theory that emerged from this same period treated such transitions as both natural and inevitable, justifying the redirection of public and private investment toward newer suburban areas while allowing older neighborhoods to deteriorate. However, this framework ignores the structural and systemic forces that actively drove the deterioration of neighborhoods like Tampa Heights. Rather than an organic inevitable process, it was shaped by a series of policy decisions, infrastructure investments, and planning priorities that systematically advantaged suburban growth over urban reinvestment."
                backgroundColor="#0f172a"
            />

            <StorySection
                title="Present: Reinvestment and Change"
                content="
                <style>
                    .th-neighborhood-wrap {
                        display: block;
                        margin: 20px 0 40px;
                    }

                    .th-neighborhood-img {
                        display: block;
                        width: 100%;
                        max-width: 900px;
                        height: auto;
                        border-radius: 8px;
                        margin: 0 0 20px 0;
                    }

                    @media (min-width: 1200px) {
                        .th-neighborhood-wrap {
                            display: grid;
                            grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
                            gap: 20px;
                            align-items: center;
                            width: 100%;
                            margin-left: 0;
                        }

                        .th-neighborhood-img {
                            max-width: 100%;
                            margin: 0 0 0;
                        }
                    }
                </style>
                <div class='th-neighborhood-wrap'>
                    <div style='display: flex; flex-direction: column; align-items: center;'>
                        <img class='th-neighborhood-img' src='/static/images/Neighborhood.png' alt='Neighborhood view of Tampa Heights' />
                        <div style='font-style:italic;'>Neighborhood view of Tampa Heights</div>
                    </div>
                    <div style='font-size:inherit;line-height:inherit;'>        Jumping forward to 1990, Tampa Heights remained a diverse area with 54% of the approximately 8,500 residents being African American, and Hispanic, White, and Asian American populations being represented as well. However, the median income of the neighborhood sat at half that of the city, with approximately 41% of residents living below the poverty line (Tampa, 2003). After decades of weakening, the late 1990s marked a turning point for Tampa Heights as a renewed interest in historic preservation, urban cores, and community restoration spurred a wave of reinvestment. Led by the Tampa Heights Civic Association and other community leaders, residents came together in 1999 to begin a multi-year planning process which culminated in the creation of the Tampa Heights Neighborhood Plan. Born out of resident concern that large-scale projects and redevelopment plans would result in the erosion of the historic fabric of the neighborhood, destroy the grid pattern of the neighborhood and continue the displacement of current residents, the Plan was formally adopted by Tampa City Council in February of 2003, and provides a guide to be used to achieve the community vision (Tampa, 2003). Also in 1999, the City of Tampa designated portions of the neighborhood as a Community Redevelopment Area (CRA) and adopted a long-term plan with the vision of a “master-planned transformation of the area” as a way to address vacancy and “blight” (Tampa Heights Riverfront History). One of the earliest projects of the CRA plan was the construction of Stetson University Law School on the grounds of the former police headquarters site (on the corner of Tampa and Henderson Streets). This development was an early catalyst to subsequent projects made possible by the partnership of private investors, public agencies, and community-based groups.
                    <br />
	            <span>   </span>Momentum accelerated in the late 2000s and early 2010s as a series of redevelopment efforts placed focus on the waterfront portion of Tampa Heights along the Hillsborough River in an attempt to transform the area from an industrial hub into a premiere waterfront community. In 2008, The Heights of Tampa development firm was the owner of a 48-acre riverfront parcel in the neighborhood. Their goal - build a $500 million project to bring homes, shops, and offices to the area. City council approved the project in 2006, but a combination of permitting, environmental cleanup, and the economic downturn slowed construction. Two years after receiving that approval, the development firm broke ground on a 600-foot segment of the river walk along the newly constructed Water Works Park, which they also began landscaping on (Jose Patino, 2008). These projects served to plug Tampa Heights into the broader River Walk, attracting foot traffic and incentivising more development and investment in the neighborhood.</div>
                </div>
                <br />
                <span>   </span>Water Works Park was completed and opened to the public in 2014, and was followed by the landmark restoration of the armature building in 2016. Originally constructed and owned by Tampa Electric Street and Railway Co, the building once served as a maintenance and storage facility for the company’s streetcars (Jose Patino, 2008). The adaptive reuse of the building honored its industrial roots and took care to preserve its historical character, while transforming it into a mixed-use facility that now includes a public market, event spaces, restaurants, and offices. This successful redevelopment project not only preserved a piece of the neighborhood’s history, but created in what is now called Armature Works a vibrant space which draws a multitude of people to the area. A major partner in redevelopment, the SoHo Capital invested a great deal into the transformation of Armature Works and have continued to invest in the completion of The Pearl apartments, the Heights Union office, and the addition of a Sprouts grocery store (Heights Riverfront CRA). Together, these projects have fundamentally reshaped the physical and economic landscape of Tampa Heights.
                <br /> 
                <div style='padding: 32px 0; text-align: center;'>
                    <img src='/static/images/TampaHeightsProject.jpg' alt='Tampa Heights Project' style='width: 100%; height: auto; border-radius: 8px; display: block; margin: 0 auto;' />
                    <div style='font-style: italic; color: rgba(255, 255, 255, 0.8);'>Tampa Heights project gets $21.5 million in funding (Staff, 2017)</div>
                </div>
                <span>   </span>Today, Tampa Heights is a re-emerging neighborhood having been shaped by both intentional planning efforts and market-driven redevelopment. Physically, the neighborhood has retained many of its streetcar-era characteristics, most notably its relatively compact grid street pattern, and historic housing stock. It has simultaneously accommodated the designation of a historic district, new infill development, and projects aimed at bringing mixed-use development to the area. A diverse and vibrant neighborhood, Tampa Heights has experienced continued public and private investment, along with strong contribution from residents. However, these changes have not come without tensions, as rising property values, redevelopment pressures, and ongoing debates over growth and preservation continue to shape its trajectory. Shifts in the built environment have been closely linked to those in the social landscape, raising important questions around equity and gentrification. 
                <br />
                <span>   </span>As defined by sociologist Ruth Glass, gentrification is a combination of processes including price rises, improvement of housing, and displacement of existing working-class populations (Whitacre, 2024) - all exhibited in Tampa Heights in recent years. Per the findings of Whitacre’s sentiment analysis, the impacts of gentrification have been palpable for residents and participants of the Tampa Heights Junior Civic Association (THJCA), with many survey respondents feeling that redevelopment is “leaving behind current residents” (Whitacre, 2024). While redevelopment has introduced new amenities and economic activity, it has also intensified housing pressures for long-term residents, with rising costs contributing to the displacement of lower-income households and disrupting community networks. These dynamics are particularly evident along the Hillsborough River, where developments like Armature Works and the River Walk have reoriented the area towards premiere amenity-driven uses and luxury housing. While the heritage and historic features of the waterfront are used as selling points, retaining the spirit of the place gets deprioritized (Avni & Teschner, 2019). Additionally, such waterfront redevelopments are often framed in terms of sustainability and placemaking, however, they can function as a form of exclusionary urban change (Austin, 2018). These patterns evidence the importance of placekeeping efforts by organizations like THJCA to preserve the existing culture and community and advocate for their community (Whitacre, 2024)"
                backgroundColor="#334155"
            />

            <StorySection
                title="The Broader Context: Planning Theory"
                content="       The focus on revitalizing specifically the waterfront area of Tampa Heights is representative of broader planning trends. For decades now, waterfront redevelopment has served as a strategic planning tool used by cities to stimulate economic activity and reposition themselves within regional and national markets (Gordon, 1996). Reimagining these formerly industrial or underutilized waterfronts has benefits, but also poses challenges due to competing interests of varying stakeholders. As Avni and Teschner describe in their 2019 article, there are several aspects of these conflicts that are pertinent to waterfront redevelopment, notably land ownership, heritage and culture, environmental and social justice, and environment and resilience (Avni & Teschner, 2019). These conflicts often culminate in complex outcomes, with perceptions and experiences of the projects varying. In the case of Tampa Heights, redevelopment along the Hillsborough River has served multiple purposes, catalyzing reinvestment and attracting new commercial and residential activity, while also reshaping the neighborhood’s identity. While projects like such are often framed as progress, claiming to provide public amenities rooted in sustainability initiatives, they can also produce uneven social impacts, enriching elites while negatively impacting others; one can argue that waterfront redevelopment, specifically that in Tampa, functions as urban revanchism, where improvements to the built environment coincide with the marginalization of existing communities (Austin, 2018). In Tampa Heights, the riverfront transformation highlights this duality, with projects like Water Works Park and the River Walk serving as both accessible public space and drivers of rising property values and redevelopment pressures which force displacement of lower-income residents.
                <br />
	            <span>   </span>Beyond its economic impact, riverfront redevelopment in Tampa Heights raises concerns related to “right to the city”, and should consider how its public space is defined, regulated, and experienced. While Water Works Park and the accompanying River Walk are public by definition, their design, programming, and management reflect a curated vision that prioritizes particular uses and users. As Austin argues, waterfront redevelopment in Tampa prioritizes the creation of clean and marketable spaces, accompanying these with heightened regulation, disproportionate policing, and implicit exclusion of behaviors and/or populations deemed undesirable (Austin, 2018). From this perspective, these redeveloped areas were not just physically redesigned, but also socially through reshaped expectations of how the space should be used and who belongs within it; enjoyment of redevelopment projects is often class-based. It can be argued that this selective “right to the city” is being normalized through such redevelopments. This is reflected in the community concerns highlighted by Whitacre - many residents of Tampa Heights feel that their perspectives and needs have not been incorporated into redevelopment, suggesting a gap between the intended functions of projects and people’s lived experience of them. Planning decisions play an important role in towing the line between eagerness to attract capital and prioritizing local community needs."
                backgroundColor="#111827"
            />

            <StorySection
                title="The Future of Tampa Heights"
                content="       There is clarity on what residents envision for the future of their neighborhood, with the Tampa Heights Redevelopment Plan emphasizing the preservation of historic character, promotion of walkability, availability of diverse and affordable housing, and increased mixed land use. Alongside this, the Tampa Heights Civic Association champions development standards which call for context-sensitive design and strong public engagement. Together, these give rise to a model of community-informed growth, where residents are key stakeholders in shaping the neighborhood. As ongoing reinvestment efforts continue, the priorities of residents underscore the need for the City and private investors to meaningfully incorporate local voices into decision-making processes. The THJCA stands to play a vital role in this as they work to foster civic engagement across the youth population, empowering them to play a part in advocating for their community (Whitacre, 2024). Incorporating these youth voices not only broadens participation but also strengthens long-term community resilience by ensuring that future generations have a role in shaping the neighborhood’s trajectory.
                <br />
                <span>   </span>With no intervention, Tampa Heights is likely to continue along its current path, with the neighborhood becoming more marketable, profitable, and desirable, and less accessible to diverse residents over the coming years. However, there are pathways to reorient towards a more equitable, community-centered approach. As reinvestment continues in Tampa Heights, there is opportunity to build on its existing strengths and highlight its rich history, elevating the existing community, while also supporting economic growth. A strong resident coalition already exists through the Civic Associations, and should be further leveraged in planning decisions. Despite these local organizations playing a key role in shaping neighborhood identity and facilitating participation, their influence is not always fully integrated into formal planning decisions. Strengthening that connection can open a pathway through the complex terrain of fostering growth that reflects the priorities of long-term residents while still accommodating change. The future of Tampa Heights will largely depend on how effectively planners, city officials, and private investors choose to incorporate existing community knowledge, and ensure that growth does not come at the expense of those who have historically shaped the area."
                backgroundColor="#3f3f46"
            />

            <StorySection
                title="Conclusion"
                content="       The evolution of Tampa Heights is illustrative of the many forces which shape and transform our urban spaces over time. From technological advancements and economic forces to shifting social dynamics and planning theories, the neighborhood has experienced significant pressures, yet has continually endured and adapted. From its inception as an early streetcar suburb in the 1880s, through its downturn beginning in the 1930s, and into its current revival, Tampa Heights has reflected both broad patterns of American urbanism and experiences unique to the city itself. Revitalization efforts have revealed the limitations of planning strategies that prioritize growth and environmental enhancement without fully addressing questions of access, representation, and long-term inclusion, as they tend to produce further inequities. The success of redevelopment projects should be measured not just by the amount of economic growth they bring, but also by how successfully they utilize a participatory planning approach - one that elevates and incorporates the priorities of those most affected by change, who stand to sustain its peripheral adverse effects. Vital to a flourishing and diverse Tampa Heights is recognition of the “strength, resilience, innovation, and agency of the community” (Whitacre, 2024)"
                backgroundColor="#1c1917"
            >
                <Box sx={{ mt: 4, textAlign: 'center' }}>
                    <Link href="/projects/tampa-heights/references" style={{ textDecoration: 'none' }}>
                        <Button
                            startIcon={<ArticleIcon />}
                            variant="outlined"
                            size="large"
                            sx={{
                                borderColor: 'rgba(255, 255, 255, 0.7)',
                                color: 'white',
                                px: 4,
                                py: 1.5,
                                borderRadius: '50px',
                                fontWeight: 600,
                                backdropFilter: 'blur(10px)',
                                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                '&:hover': {
                                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                                    borderColor: 'white'
                                }
                            }}
                        >
                            View References
                        </Button>
                    </Link>
                </Box>
            </StorySection>
        </Box>
    );
};

export default TampaHeightsProject;