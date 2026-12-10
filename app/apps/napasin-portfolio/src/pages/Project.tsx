import { Heading } from '@astryxdesign/core/Heading'
import { Link } from '@astryxdesign/core/Link'
import { MetadataList, MetadataListItem } from '@astryxdesign/core/MetadataList'
import { VStack } from '@astryxdesign/core/Stack'
import { Text } from '@astryxdesign/core/Text'
import { t } from '~/content/copy'
import { fact } from '~/content/facts'
import { projectStudies, type Project as ProjectT } from '~/content/site'
import { usePageDescription } from './shared'
import { FieldPage, Page, Shell } from './Shell'
import { ownRatio, WorkTile } from './parts'

/**
 * Project page (C-02 step 6), from Astryx's detail-page frame cut down to the site's three-part rhythm: the label and the project's name
 * as the page's one large line; its paragraph on seven columns beside the facts on four (my role, team, outcome; years only once
 * settled); then its public case studies as the index's tiles, in the owner's order. Only a project with two or more public case
 * studies has this page (R5); hidden ones are never counted.
 */
export function Project({ project }: { project: ProjectT }) {
  const studies = projectStudies(project)
  const years = fact(project.years)
  const role = project.role ? fact(project.role) : null
  const team = project.team ? fact(project.team) : null
  const outcome = project.outcome ? fact(project.outcome) : null
  usePageDescription(project.description ?? null)
  return (
    <Shell screen="work" title={project.name}>
      <FieldPage label={project.name}>
        <VStack gap={4}>
          <Link href="#/work" type="supporting" color="secondary">{t('C02.project.back')}</Link>
          <VStack gap={2}>
            <Text type="note" color="secondary">{t('C02.project.label')}</Text>
            <Heading level={1} type="display-1">{project.name}</Heading>
          </VStack>
        </VStack>
        <div className="np-grid np-project">
          {project.line && <Text type="large" className="np-lead">{project.line}</Text>}
          <VStack className="np-credit">
            <MetadataList orientation="vertical" label={{ position: 'top' }}>
              {years && <MetadataListItem label={t('C02.project.years')}>{years}</MetadataListItem>}
              {role && <MetadataListItem label={t('C02.project.role')}>{role}</MetadataListItem>}
              {team && <MetadataListItem label={t('C02.project.team')}>{team}</MetadataListItem>}
              {outcome && <MetadataListItem label={t('C02.project.outcome')}>{outcome}</MetadataListItem>}
            </MetadataList>
          </VStack>
        </div>
      </FieldPage>
      <Page gap={6}>
        <VStack gap={4} as="section" aria-labelledby="np-studies">
          {/* Opened like "(works) 04" on home: the label is the section's heading. */}
          <Text as="h2" id="np-studies" type="note" color="secondary" hasTabularNumbers>({t('C02.project.studies')}) {String(studies.length).padStart(2, '0')}</Text>
          <div className="np-cols np-cols--tiles">
            {studies.map((s) => <WorkTile key={s.slug} s={s} ratio={ownRatio(s)} reveal={false} />)}
          </div>
        </VStack>
      </Page>
    </Shell>
  )
}
