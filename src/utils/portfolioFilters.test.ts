import test from 'node:test';
import assert from 'node:assert/strict';
import { DESIGN_WORKS, PROJECTS, SKILL_GROUPS } from '../data/cvData';
import {
  filterDesignWorksByCategory,
  filterProjectsByTrack,
  filterSkillsByTrack,
  getTrackCounts,
  matchesProjectQuery,
} from './portfolioFilters';

test('filterProjectsByTrack returns all projects when track is all', () => {
  const result = filterProjectsByTrack(PROJECTS, 'all');
  assert.equal(result.length, PROJECTS.length);
});

test('filterProjectsByTrack includes hybrid projects in both rnd and tech tracks', () => {
  const rnd = filterProjectsByTrack(PROJECTS, 'rnd');
  const tech = filterProjectsByTrack(PROJECTS, 'tech');

  assert.ok(rnd.some((p) => p.id === 'probiotic-sausage'));
  assert.ok(rnd.some((p) => p.id === 'production-turnaround'));
  assert.ok(!rnd.some((p) => p.id === 'erp-mirota'));

  assert.ok(tech.some((p) => p.id === 'erp-mirota'));
  assert.ok(tech.some((p) => p.id === 'production-turnaround'));
  assert.ok(!tech.some((p) => p.id === 'probiotic-sausage'));
});

test('getTrackCounts reflects accurate totals per discipline', () => {
  const counts = getTrackCounts(PROJECTS);
  assert.equal(counts.all, 6);
  assert.equal(counts.rnd, 4);
  assert.equal(counts.tech, 3);
});

test('filterSkillsByTrack partitions R&D and Tech skills cleanly', () => {
  const allSkills = filterSkillsByTrack(SKILL_GROUPS, 'all');
  const rndSkills = filterSkillsByTrack(SKILL_GROUPS, 'rnd');
  const techSkills = filterSkillsByTrack(SKILL_GROUPS, 'tech');

  assert.equal(allSkills.length, 6);
  assert.equal(rndSkills.length, 3);
  assert.equal(techSkills.length, 3);
});

test('filterDesignWorksByCategory filters graphic design pieces accurately', () => {
  assert.equal(filterDesignWorksByCategory(DESIGN_WORKS, 'all').length, 4);
  assert.equal(filterDesignWorksByCategory(DESIGN_WORKS, 'Print Media').length, 2);
  assert.equal(filterDesignWorksByCategory(DESIGN_WORKS, 'T-Shirt').length, 1);
  assert.equal(filterDesignWorksByCategory(DESIGN_WORKS, 'Logo').length, 1);
});

test('matchesProjectQuery filters case-insensitively across highlights and stack', () => {
  const erp = PROJECTS.find((p) => p.id === 'erp-mirota')!;
  const sausage = PROJECTS.find((p) => p.id === 'probiotic-sausage')!;

  assert.equal(matchesProjectQuery(erp, 'COGS'), true);
  assert.equal(matchesProjectQuery(erp, 'fermentation'), false);
  assert.equal(matchesProjectQuery(sausage, 'probiotic'), true);
  assert.equal(matchesProjectQuery(sausage, '   '), true);
});
