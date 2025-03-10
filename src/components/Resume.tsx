
import { motion } from 'framer-motion';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, GraduationCap, Award } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const Resume = () => {
  const education = [
    {
      degree: 'Bachelor of Science in Computer Science',
      institution: 'IQRA University',
      period: 'Oct 2022 - Present',
      description: 'CGPA 3.83.',
    },
    {
      degree: 'Intermediate in Computer Science',
      institution: 'Govt. Degree Boys College Sachal Goth at Ghazi Goth',
      period: 'Nov 2020 - Aug 2022',
      description: 'Grade: 70% (A Grade).',
    },
    {
      degree: 'Matriculation in Biology',
      institution: 'AI-Rasheed Public Secondary School',
      period: 'Sep 2018 - Aug 2020',
      description: 'Grade: 61% (B Grade).',
    },
  ];

  const certifications = [
    {
      title: 'Neo4j Fundamentals',
      issuer: 'Neo4j',
      date: 'Feb 2025',
      description: 'Skills: Neo4j, GraphQL, Graph Databases, Cypher Query Language, Database Development.',
      credential: 'Credential ID: 37adb7e2-432e-4048-8193-0509d2de5fb6',
    },
  ];

  return (
    <div className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My Resume</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
            A summary of my education and certifications.
          </p>
          <Button className="mt-8" size="lg">
            <Download className="mr-2 h-4 w-4" /> 
            <a href="/Muhammad%20Raza%20CV.pdf" download="Muhammad Raza CV.pdf" className="text-inherit">Download Resume</a>
          </Button>
        </motion.div>

        <Tabs defaultValue="education" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-12">
            <TabsTrigger value="education">
              <GraduationCap className="mr-2 h-4 w-4" /> Education
            </TabsTrigger>
            <TabsTrigger value="certifications">
              <Award className="mr-2 h-4 w-4" /> Certifications
            </TabsTrigger>
          </TabsList>

          <TabsContent value="education">
            <div className="space-y-8">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle>{edu.degree}</CardTitle>
                          <CardDescription className="text-lg font-medium mt-1">
                            {edu.institution}
                          </CardDescription>
                        </div>
                        <span className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full">
                          {edu.period}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{edu.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="certifications">
            <div className="space-y-8">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle>{cert.title}</CardTitle>
                          <CardDescription className="text-lg font-medium mt-1">
                            {cert.issuer}
                          </CardDescription>
                        </div>
                        <span className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full">
                          {cert.date}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{cert.description}</p>
                      <p className="text-muted-foreground">{cert.credential}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Resume;