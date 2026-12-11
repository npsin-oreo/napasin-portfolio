import { Heading } from '@astryxdesign/core/Heading'
import { Link } from '@astryxdesign/core/Link'
import { MetadataList, MetadataListItem } from '@astryxdesign/core/MetadataList'
import { HStack, VStack } from '@astryxdesign/core/Stack'
import { Text } from '@astryxdesign/core/Text'
import { t } from '~/content/copy'
import { fact } from '~/content/facts'
import { projectStudies, type Project as ProjectT } from '~/content/site'
import { MEASURE, useIsPhone, usePageDescription } from './shared'
import { FieldPage, Page, Shell } from './Shell'
import { ownRatio, WorkTile } from './parts'

/**
 * Project page (C-02 step 6), from Astryx's detail-page frame cut down to the site's three-part rhythm: the label and the project's name
 * as the page's one large line on a short field band (f-06); under it on the ground its paragraph on seven columns beside the facts on four (my role, team, outcome; years only once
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
  const isPhone = useIsPhone()
  return (
    <Shell screen="work" title={project.name}>
      {/* f-06: the field holds only back, the label and the name, a short band; the line and the facts sit on the ground under it. */}
      <FieldPage label={project.name} paddingBlock={8}>
        {/* J1: the case head's anatomy: back on the rail's columns (beside the label at 390), the label, the name, one meta line. */}
        <div className="np-grid np-case">
          {!isPhone && (
            <VStack className="np-rail-head">
              <Link href="#/work" type="supporting" color="secondary" className="np-hit">{t('C02.project.back')}</Link>
            </VStack>
          )}
          <VStack gap={4} className="np-wide">
            <HStack gap={4} vAlign="center" wrap="wrap">
              {isPhone && <Link href="#/work" type="supporting" color="secondary" className="np-hit">{t('C02.project.back')}</Link>}
              <Text type="note" color="secondary">{t('C02.project.label')}</Text>
            </HStack>
            <VStack gap={3}>
              <Heading level={1} type="display-1" color="accent">{project.name}</Heading>
              <Text type="note" color="secondary">{t('C02.case.author')}</Text>
            </VStack>
          </VStack>
        </div>
      </FieldPage>
      <Page>
        {/* f-14 (J-1): the body on the head's edge, as a case study: the line and the role at the measure, the short facts in one row,
            then the case studies, all on the body's nine. */}
        <div className="np-grid np-case">
          <VStack gap={10} className="np-wide">
            <VStack gap={8}>
              {project.line && <VStack maxWidth={MEASURE}><Text type="large">{project.line}</Text></VStack>}
              <VStack gap={5}>
                {role && (
                  <VStack maxWidth={MEASURE}>
                    <MetadataList label={{ position: 'top' }}>
                      <MetadataListItem label={t('C02.project.role')}>{t('C02.project.role.value', { role })}</MetadataListItem>
                    </MetadataList>
                  </VStack>
                )}
                <MetadataList columns={isPhone ? 'single' : [years, team, outcome].filter(Boolean).length} label={{ position: 'top' }}>
                  {years && <MetadataListItem label={t('C02.project.years')}>{years}</MetadataListItem>}
                  {team && <MetadataListItem label={t('C02.project.team')}>{team}</MetadataListItem>}
                  {outcome && <MetadataListItem label={t('C02.project.outcome')}>{outcome}</MetadataListItem>}
                </MetadataList>
              </VStack>
            </VStack>
            <VStack gap={4} as="section" aria-labelledby="np-studies">
              {/* Opened like "(works) 04" on home: the label is the section's heading. */}
              <Text as="h2" id="np-studies" type="note" color="secondary" hasTabularNumbers>({t('C02.project.studies')}) {String(studies.length).padStart(2, '0')}</Text>
              <div className="np-cols np-cols--tiles">
                {studies.map((s) => <WorkTile key={s.slug} s={s} ratio={ownRatio(s)} reveal={false} />)}
              </div>
            </VStack>
          </VStack>
        </div>
      </Page>
    </Shell>
  )
}
