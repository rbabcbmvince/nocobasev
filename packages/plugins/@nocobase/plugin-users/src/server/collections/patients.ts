/**
 * This file is part of the NocoBase (R) project.
 * Copyright (c) 2020-2024 NocoBase Co., Ltd.
 * Authors: NocoBase Team.
 *
 * This project is dual-licensed under AGPL-3.0 and NocoBase Commercial License.
 * For more information, please refer to: https://www.nocobase.com/agreement.
 */

import { defineCollection } from '@nocobase/database';

export default defineCollection({
  origin: '@nocobase/plugin-users',
  dumpRules: {
    group: 'data',
  },
  migrationRules: ['schema-only', 'overwrite'],
  name: 'patients',
  title: '{{t("Patients")}}',
  sortable: 'sort',
  shared: true,
  fields: [
    {
      name: 'id',
      type: 'bigInt',
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
      uiSchema: { type: 'number', title: '{{t("ID")}}', 'x-component': 'InputNumber', 'x-read-pretty': true },
      interface: 'id',
    },
    {
      interface: 'input',
      type: 'string',
      name: 'firstName',
      uiSchema: { type: 'string', title: '{{t("First Name")}}', 'x-component': 'Input' },
    },
    {
      interface: 'input',
      type: 'string',
      name: 'middleName',
      uiSchema: { type: 'string', title: '{{t("Middle Name")}}', 'x-component': 'Input' },
    },
    {
      interface: 'input',
      type: 'string',
      name: 'lastName',
      uiSchema: { type: 'string', title: '{{t("Last Name")}}', 'x-component': 'Input' },
    },
    {
      interface: 'date',
      type: 'date',
      name: 'dateOfBirth',
      uiSchema: {
        'x-component-props': { dateFormat: 'YYYY-MM-DD' },
        type: 'datetime',
        title: '{{t("Date of Birth")}}',
        'x-component': 'DatePicker',
      },
    },
    {
      interface: 'select',
      type: 'string',
      name: 'sex',
      uiSchema: { type: 'string', title: '{{t("Sex")}}', 'x-component': 'Select', enum: ['Male', 'Female', 'Other'] },
    },
    {
      interface: 'input',
      type: 'string',
      name: 'contactNumber',
      uiSchema: { type: 'string', title: '{{t("Contact Number")}}', 'x-component': 'Input' },
    },
    {
      interface: 'email',
      type: 'string',
      name: 'email',
      uiSchema: { type: 'string', title: '{{t("Email")}}', 'x-component': 'Input', 'x-validator': 'email' },
    },
    {
      interface: 'input',
      type: 'string',
      name: 'addressStreet',
      uiSchema: { type: 'string', title: '{{t("Address - Street")}}', 'x-component': 'Input' },
    },
    {
      interface: 'input',
      type: 'string',
      name: 'addressBrgy',
      uiSchema: { type: 'string', title: '{{t("Address - Brgy")}}', 'x-component': 'Input' },
    },
    {
      interface: 'input',
      type: 'string',
      name: 'addressCity',
      uiSchema: { type: 'string', title: '{{t("Address - Municipality/City")}}', 'x-component': 'Input' },
    },
    {
      interface: 'input',
      type: 'string',
      name: 'addressProvince',
      uiSchema: { type: 'string', title: '{{t("Address - Province")}}', 'x-component': 'Input' },
    },
    {
      interface: 'input',
      type: 'string',
      name: 'philhealthNumber',
      uiSchema: { type: 'string', title: '{{t("PhilHealth Number")}}', 'x-component': 'Input' },
    },
    {
      interface: 'input',
      type: 'string',
      name: 'occupation',
      uiSchema: { type: 'string', title: '{{t("Occupation")}}', 'x-component': 'Input' },
    },
    {
      interface: 'select',
      type: 'string',
      name: 'civilStatus',
      uiSchema: {
        type: 'string',
        title: '{{t("Civil Status")}}',
        'x-component': 'Select',
        enum: ['Single', 'Married', 'Widowed', 'Separated', 'Divorced', 'Other'],
      },
    },
    {
      uiSchema: {
        'x-component-props': { dateFormat: 'YYYY-MM-DD' },
        type: 'datetime',
        title: '{{t("Created at")}}',
        'x-component': 'DatePicker',
        'x-read-pretty': true,
      },
      name: 'createdAt',
      type: 'date',
      field: 'createdAt',
      interface: 'createdAt',
    },
    {
      uiSchema: {
        'x-component-props': { dateFormat: 'YYYY-MM-DD' },
        type: 'datetime',
        title: '{{t("Last updated at")}}',
        'x-component': 'DatePicker',
        'x-read-pretty': true,
      },
      name: 'updatedAt',
      type: 'date',
      field: 'updatedAt',
      interface: 'updatedAt',
    },
  ],
});
