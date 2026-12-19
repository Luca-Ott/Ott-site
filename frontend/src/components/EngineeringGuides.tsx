import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import NavigationLink from './NavigationLink';
import { colors } from '../theme/tokens';

const topics = {
  "resources": [
    "Choose an AI engineering guide",
    "Start with the inventory for a new product. For an existing system, use the gap analysis to identify missing evidence. The oversight guide covers how to test a reviewer’s ability to intervene.",
    "Explore AI resources"
  ],
  "nomorefakenews": [
    "How a newsroom can verify a claim",
    "A clip can be authentic and still carry a misleading caption. Trace the earliest available upload, compare the date and location with independent reporting, and flag unresolved details for a human reviewer. Keep a record of any correction alongside the evidence.",
    "Explore NoMoreFakeNews"
  ],
  "research-development": [
    "From a research question to a pilot",
    "Start with one decision the prototype needs to inform. Choose a baseline and agree on a failure condition before building. These examples show what to measure when testing an idea in applied AI, identity or infrastructure.",
    "Explore our R&D programme"
  ]
} as const;

const examples = [
  {
    slug: 'how-generative-ai-agents-are-rearchitecting-enterprise-software-in-2026',
    topic: 'research-development',
    label: 'Testing AI agents in enterprise software',
    title: 'What happens when an agent retries a task?',
    body: 'Imagine a support agent that opens a replacement order. The order system saves it, but the reply times out. Replay the same request with the original operation ID and check the order history. A passing test shows one replacement, one customer notification and a record of both attempts. If the agent cannot confirm the outcome, route the case to a person before dispatch.',
  },
  {
    slug: 'from-lab-to-live-systems-industrialising-research-in-software-engineering',
    topic: 'research-development',
    label: 'Moving a research prototype into production',
    title: 'Run the prototype beside the current system',
    body: 'Take a prototype that routes support tickets. Let it suggest a queue while the existing service still assigns each ticket. In a sample of 200 tickets, suppose the systems disagree on 12. Review those 12 with the support team and check a sample of the agreements for shared mistakes. If either system misses an urgent case, add it to the release tests and repeat the trial.',
  },
  {
    slug: 'eu-ai-act-compliance-for-irish-startups-in-2026-a-practical-engineering-playbook',
    topic: 'resources',
    label: 'AI systems inventory for Irish startups',
    title: 'Trace one release from input to decision',
    body: 'Take a support ticket that your product routes automatically. Record the model version, the fields it reads, the queue it selects and who can change that choice. Run the same ticket after an update and attach both outcomes to the release record. A changed route gives the reviewer a specific decision to investigate.',
  },
  {
    slug: 'highrisk-ai-under-the-eu-ai-act-a-practical-conformity-blueprint-for-ireland',
    topic: 'resources',
    label: 'Human oversight for high-risk AI',
    title: 'Rehearse a human override',
    body: 'Use a fictional application that the system ranks incorrectly. Ask a reviewer to find the evidence, change the outcome and explain the decision. Check that the downstream queue reflects the correction. Save the original output, the override and the final action together so a second reviewer can reconstruct the event.',
  },
  {
    slug: 'a-7step-eu-ai-act-gap-analysis-methodology-for-existing-ai-products',
    topic: 'resources',
    label: 'A seven-step AI gap analysis',
    title: 'Turn a missing record into a test',
    body: 'Suppose a team can retrieve a prediction but cannot identify which model produced it. Give the release owner a concrete acceptance test. Select a historical prediction, locate its model and configuration, and recover the evaluation report for that release. Keep the gap open until a colleague can repeat the lookup.',
  },
  {
    slug: 'zero-knowledge-identity-layers-rethinking-kyc-for-institutional-finance',
    topic: 'research-development',
    label: 'Identity checks with less personal data',
    title: 'What happens when a credential expires?',
    body: 'Consider a customer who passed an eligibility check on Monday. The issuer withdraws the credential on Tuesday. On Wednesday, the service should check its current status before granting access. Map the fallback for an unavailable issuer and document what the reviewer can see without copying the customer’s identity documents into another system.',
  },
  {
    slug: 'beyond-fake-news-architecting-trust-infrastructure-for-the-posttruth-internet',
    topic: 'nomorefakenews',
    label: 'How corrections travel across the web',
    title: 'Follow a correction across copies',
    body: 'Imagine a publisher corrects the location in a photo caption after three outlets have reused the image. Keep the original caption, the correction and the evidence for the new location together. Then check each copy. A reader arriving through a repost should be able to find the correction and understand what changed.',
  },
  {
    slug: 'designing-software-that-ages-well-architectures-for-mission-critical-longevity',
    topic: 'research-development',
    label: 'Software that survives a migration',
    title: 'Rehearse a storage migration',
    body: 'Choose a record written by the oldest client you still support. Read it through the proposed storage layer, update one field and reopen it in the old client. Compare dates, defaults and unknown fields. If the round trip loses information, fix the conversion before relying on rollback as a recovery plan.',
  },
  {
    slug: 'inside-an-ai-fake-news-detector-pipelines-graphs-and-human-oversight',
    topic: 'nomorefakenews',
    label: 'Inside a fake news detector',
    title: 'Count independent sources',
    body: 'Three sites report the same claim. Two quote the third, and the third links to an unavailable video. Draw the citation paths before counting agreement. The reviewer now has one unverified source to investigate and a clear reason to request the original footage before publishing a verdict.',
  },
  {
    slug: 'cyber-resilience-vs-autonomous-attackers-redesigning-defence-for-ai-threats',
    topic: 'research-development',
    label: 'Cyber resilience and containment drills',
    title: 'Run a containment drill',
    body: 'In a test environment, simulate unusual activity from a service account used by two applications. Ask the response team to isolate the affected workload while keeping the other service available. Measure time to containment, interrupted requests and time to restore access. Use the results to review which permissions the services share.',
  },
  {
    slug: 'why-dublin-is-emerging-as-europes-most-strategic-hub-for-applied-ai',
    topic: 'research-development',
    label: 'Planning an applied AI pilot in Dublin',
    title: 'Test a Dublin pilot before expanding it',
    body: 'For a document review pilot, bring a local domain specialist and an engineer together to classify the same sample independently. Record disputed cases, the time required to resolve them and which examples can be retained for evaluation. That gives the team a baseline for comparing a second site.',
  },
  {
    slug: 'ai-agents-as-cloud-conductors-orchestrating-multi-cloud-cost-intelligence',
    topic: 'research-development',
    label: 'Multi-cloud costs beyond compute',
    title: 'Price the whole workload',
    body: 'Suppose a proposed move saves €120 a month on compute but adds €85 in data transfer and €50 in storage. The new placement costs €15 more each month before migration work. Give the agent a cost ceiling for the complete workload and require it to show the assumptions behind any proposed move.',
  },
] as const;

type Topic = keyof typeof topics;

function Panel({ eyebrow, title, body, children }: {
  eyebrow: string;
  title: string;
  body: string;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.wrap}>
      <View style={styles.panel}>
        <Text style={styles.eyebrow}>{eyebrow}</Text>
        <Text role="heading" aria-level={2} style={styles.title}>{title}</Text>
        <Text style={styles.body}>{body}</Text>
        {children}
      </View>
    </View>
  );
}

export function TopicGuides({ topic }: { topic: Topic }) {
  const [title, body] = topics[topic];
  return (
    <Panel eyebrow="ENGINEERING GUIDES" title={title} body={body}>
      {examples.filter(item => item.topic === topic).map(item => (
        <NavigationLink key={item.slug} href={`/blog/${item.slug}`} style={styles.row}>
          <Text style={styles.link}>{item.label}</Text>
          <Text style={styles.arrow}>→</Text>
        </NavigationLink>
      ))}
    </Panel>
  );
}

export function PracticalExample({ slug }: { slug: string }) {
  const example = examples.find(item => item.slug === slug);
  if (!example) return null;
  return (
    <Panel eyebrow="IN PRACTICE" title={example.title} body={example.body}>
      <NavigationLink href={`/${example.topic}`} style={styles.row}>
        <Text style={styles.link}>{topics[example.topic][2]}</Text>
        <Text style={styles.arrow}>→</Text>
      </NavigationLink>
    </Panel>
  );
}

const styles = StyleSheet.create({
  wrap: { width: '100%', maxWidth: 820, alignSelf: 'center', paddingHorizontal: 20, marginVertical: 28 },
  panel: { padding: 22, borderRadius: 20, backgroundColor: '#0D1326', borderColor: '#27395B', borderWidth: 1 },
  eyebrow: { color: colors.cyan, fontWeight: '800', letterSpacing: 1.8, fontSize: 12 },
  title: { color: colors.text, fontSize: 25, lineHeight: 32, fontWeight: '800', marginVertical: 12 },
  body: { color: '#CBD5E1', fontSize: 16, lineHeight: 26, marginBottom: 18 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 13, borderTopWidth: 1, borderTopColor: colors.borderStrong },
  link: { color: '#93C5FD', flex: 1, fontSize: 16, lineHeight: 23, fontWeight: '600' },
  arrow: { marginLeft: 12, fontSize: 20, color: colors.cyan },
});
