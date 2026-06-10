import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Create CLI Token",
					"value": "Create CLI Token",
					"action": "Create CLI Token",
					"description": "Creates a CLI token for the Airflow CLI. To learn more, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/call-mwaa-apis-cli.html\">Creating an Apache Airflow CLI token</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/clitoken/{{$parameter[\"Name\"]}}"
						}
					}
				},
				{
					"name": "Create Environment",
					"value": "Create Environment",
					"action": "Create Environment",
					"description": "Creates an Amazon Managed Workflows for Apache Airflow (MWAA) environment.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/environments/{{$parameter[\"Name\"]}}"
						}
					}
				},
				{
					"name": "Delete Environment",
					"value": "Delete Environment",
					"action": "Delete Environment",
					"description": "Deletes an Amazon Managed Workflows for Apache Airflow (MWAA) environment.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/environments/{{$parameter[\"Name\"]}}"
						}
					}
				},
				{
					"name": "Get Environment",
					"value": "Get Environment",
					"action": "Get Environment",
					"description": "Describes an Amazon Managed Workflows for Apache Airflow (MWAA) environment.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/environments/{{$parameter[\"Name\"]}}"
						}
					}
				},
				{
					"name": "Update Environment",
					"value": "Update Environment",
					"action": "Update Environment",
					"description": "Updates an Amazon Managed Workflows for Apache Airflow (MWAA) environment.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/environments/{{$parameter[\"Name\"]}}"
						}
					}
				},
				{
					"name": "Create Web Login Token",
					"value": "Create Web Login Token",
					"action": "Create Web Login Token",
					"description": "Creates a web login token for the Airflow Web UI. To learn more, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/call-mwaa-apis-web.html\">Creating an Apache Airflow web login token</a>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/webtoken/{{$parameter[\"Name\"]}}"
						}
					}
				},
				{
					"name": "List Environments",
					"value": "List Environments",
					"action": "List Environments",
					"description": "Lists the Amazon Managed Workflows for Apache Airflow (MWAA) environments.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/environments"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "Lists the key-value tag pairs associated to the Amazon Managed Workflows for Apache Airflow (MWAA) environment. For example, <code>\"Environment\": \"Staging\"</code>. ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tags/{{$parameter[\"ResourceArn\"]}}"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "Associates key-value tag pairs to your Amazon Managed Workflows for Apache Airflow (MWAA) environment. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/tags/{{$parameter[\"ResourceArn\"]}}"
						}
					}
				},
				{
					"name": "Publish Metrics",
					"value": "Publish Metrics",
					"action": "Publish Metrics",
					"description": " <b>Internal only</b>. Publishes environment health metrics to Amazon CloudWatch.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/metrics/environments/{{$parameter[\"EnvironmentName\"]}}"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "Removes key-value tag pairs associated to your Amazon Managed Workflows for Apache Airflow (MWAA) environment. For example, <code>\"Environment\": \"Staging\"</code>.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/tags/{{$parameter[\"ResourceArn\"]}}#tagKeys"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /clitoken/{Name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create CLI Token"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"required": true,
			"description": "The name of the Amazon MWAA environment. For example, <code>MyMWAAEnvironment</code>.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create CLI Token"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create CLI Token"
					]
				}
			}
		},
		{
			"displayName": "PUT /environments/{Name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"required": true,
			"description": "The name of the Amazon MWAA environment. For example, <code>MyMWAAEnvironment</code>.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Airflow Configuration Options",
			"name": "AirflowConfigurationOptions",
			"type": "json",
			"default": "{}",
			"description": "A list of key-value pairs containing the Apache Airflow configuration options you want to attach to your environment. For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html\">Apache Airflow configuration options</a>.",
			"routing": {
				"send": {
					"property": "AirflowConfigurationOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Airflow Version",
			"name": "AirflowVersion",
			"type": "string",
			"default": "",
			"description": "The Apache Airflow version for your environment. If no value is specified, it defaults to the latest version. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>. For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/airflow-versions.html\">Apache Airflow versions on Amazon Managed Workflows for Apache Airflow (MWAA)</a>.",
			"routing": {
				"send": {
					"property": "AirflowVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Dag S 3 Path",
			"name": "DagS3Path",
			"type": "string",
			"default": "",
			"description": "The relative path to the DAGs folder on your Amazon S3 bucket. For example, <code>dags</code>. For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html\">Adding or updating DAGs</a>.",
			"routing": {
				"send": {
					"property": "DagS3Path",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Environment Class",
			"name": "EnvironmentClass",
			"type": "string",
			"default": "",
			"description": "The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html\">Amazon MWAA environment class</a>.",
			"routing": {
				"send": {
					"property": "EnvironmentClass",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Execution Role Arn",
			"name": "ExecutionRoleArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the execution role for your environment. An execution role is an Amazon Web Services Identity and Access Management (IAM) role that grants MWAA permission to access Amazon Web Services services and resources used by your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html\">Amazon MWAA Execution role</a>.",
			"routing": {
				"send": {
					"property": "ExecutionRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Kms Key",
			"name": "KmsKey",
			"type": "string",
			"default": "",
			"description": "The Amazon Web Services Key Management Service (KMS) key to encrypt the data in your environment. You can use an Amazon Web Services owned CMK, or a Customer managed CMK (advanced). For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/create-environment.html\">Create an Amazon MWAA environment</a>.",
			"routing": {
				"send": {
					"property": "KmsKey",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Logging Configuration",
			"name": "LoggingConfiguration",
			"type": "json",
			"default": "{\n  \"DagProcessingLogs\": {\n    \"Enabled\": {},\n    \"LogLevel\": {}\n  },\n  \"SchedulerLogs\": {},\n  \"TaskLogs\": {},\n  \"WebserverLogs\": {},\n  \"WorkerLogs\": {}\n}",
			"description": "Defines the Apache Airflow log types to send to CloudWatch Logs.",
			"routing": {
				"send": {
					"property": "LoggingConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Max Workers",
			"name": "MaxWorkers",
			"type": "number",
			"default": 0,
			"description": "The maximum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. For example, <code>20</code>. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the one worker that is included with your environment, or the number you specify in <code>MinWorkers</code>.",
			"routing": {
				"send": {
					"property": "MaxWorkers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Min Workers",
			"name": "MinWorkers",
			"type": "number",
			"default": 0,
			"description": "The minimum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the worker count you specify in the <code>MinWorkers</code> field. For example, <code>2</code>.",
			"routing": {
				"send": {
					"property": "MinWorkers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Network Configuration",
			"name": "NetworkConfiguration",
			"type": "json",
			"default": "{\n  \"SecurityGroupIds\": [\n    null\n  ],\n  \"SubnetIds\": {}\n}",
			"description": "Describes the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html\">About networking on Amazon MWAA</a>.",
			"routing": {
				"send": {
					"property": "NetworkConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Plugins S 3 Object Version",
			"name": "PluginsS3ObjectVersion",
			"type": "string",
			"default": "",
			"description": "The version of the plugins.zip file on your Amazon S3 bucket. You must specify a version each time a plugins.zip file is updated. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html\">How S3 Versioning works</a>.",
			"routing": {
				"send": {
					"property": "PluginsS3ObjectVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Plugins S 3 Path",
			"name": "PluginsS3Path",
			"type": "string",
			"default": "",
			"description": "The relative path to the <code>plugins.zip</code> file on your Amazon S3 bucket. For example, <code>plugins.zip</code>. If specified, then the <code>plugins.zip</code> version is required. For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html\">Installing custom plugins</a>.",
			"routing": {
				"send": {
					"property": "PluginsS3Path",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Requirements S 3 Object Version",
			"name": "RequirementsS3ObjectVersion",
			"type": "string",
			"default": "",
			"description": "The version of the <code>requirements.txt</code> file on your Amazon S3 bucket. You must specify a version each time a requirements.txt file is updated. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html\">How S3 Versioning works</a>.",
			"routing": {
				"send": {
					"property": "RequirementsS3ObjectVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Requirements S 3 Path",
			"name": "RequirementsS3Path",
			"type": "string",
			"default": "",
			"description": "The relative path to the <code>requirements.txt</code> file on your Amazon S3 bucket. For example, <code>requirements.txt</code>. If specified, then a version is required. For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html\">Installing Python dependencies</a>.",
			"routing": {
				"send": {
					"property": "RequirementsS3Path",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Schedulers",
			"name": "Schedulers",
			"type": "number",
			"default": 0,
			"description": "<p>The number of Apache Airflow schedulers to run in your environment. Valid values:</p> <ul> <li> <p>v2 - Accepts between 2 to 5. Defaults to 2.</p> </li> <li> <p>v1 - Accepts 1.</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "Schedulers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source Bucket Arn",
			"name": "SourceBucketArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html\">Create an Amazon S3 bucket for Amazon MWAA</a>.",
			"routing": {
				"send": {
					"property": "SourceBucketArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Startup Script S 3 Object Version",
			"name": "StartupScriptS3ObjectVersion",
			"type": "string",
			"default": "",
			"description": "<p>The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href=\"https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html\">version ID</a> that Amazon S3 assigns to the file every time you update the script. </p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html\">Using a startup script</a>. </p>",
			"routing": {
				"send": {
					"property": "StartupScriptS3ObjectVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Startup Script S 3 Path",
			"name": "StartupScriptS3Path",
			"type": "string",
			"default": "",
			"description": "<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html\">Using a startup script</a>. </p>",
			"routing": {
				"send": {
					"property": "StartupScriptS3Path",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The key-value tag pairs you want to associate to your environment. For example, <code>\"Environment\": \"Staging\"</code>. For more information, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html\">Tagging Amazon Web Services resources</a>.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Webserver Access Mode",
			"name": "WebserverAccessMode",
			"type": "options",
			"default": "PRIVATE_ONLY",
			"description": "The Apache Airflow <i>Web server</i> access mode. For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html\">Apache Airflow access modes</a>.",
			"options": [
				{
					"name": "PRIVATE ONLY",
					"value": "PRIVATE_ONLY"
				},
				{
					"name": "PUBLIC ONLY",
					"value": "PUBLIC_ONLY"
				}
			],
			"routing": {
				"send": {
					"property": "WebserverAccessMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Weekly Maintenance Window Start",
			"name": "WeeklyMaintenanceWindowStart",
			"type": "string",
			"default": "",
			"description": "The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time to start weekly maintenance updates of your environment in the following format: <code>DAY:HH:MM</code>. For example: <code>TUE:03:30</code>. You can specify a start time in 30 minute increments only.",
			"routing": {
				"send": {
					"property": "WeeklyMaintenanceWindowStart",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Environment"
					]
				}
			}
		},
		{
			"displayName": "DELETE /environments/{Name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Environment"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"required": true,
			"description": "The name of the Amazon MWAA environment. For example, <code>MyMWAAEnvironment</code>.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Environment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Environment"
					]
				}
			}
		},
		{
			"displayName": "GET /environments/{Name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Environment"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"required": true,
			"description": "The name of the Amazon MWAA environment. For example, <code>MyMWAAEnvironment</code>.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Environment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Environment"
					]
				}
			}
		},
		{
			"displayName": "PATCH /environments/{Name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"required": true,
			"description": "The name of your Amazon MWAA environment. For example, <code>MyMWAAEnvironment</code>.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Airflow Configuration Options",
			"name": "AirflowConfigurationOptions",
			"type": "json",
			"default": "{}",
			"description": "A list of key-value pairs containing the Apache Airflow configuration options you want to attach to your environment. For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-env-variables.html\">Apache Airflow configuration options</a>.",
			"routing": {
				"send": {
					"property": "AirflowConfigurationOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Airflow Version",
			"name": "AirflowVersion",
			"type": "string",
			"default": "",
			"description": "The Apache Airflow version for your environment. If no value is specified, defaults to the latest version. Valid values: <code>1.10.12</code>, <code>2.0.2</code>, <code>2.2.2</code>, and <code>2.4.3</code>.",
			"routing": {
				"send": {
					"property": "AirflowVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Dag S 3 Path",
			"name": "DagS3Path",
			"type": "string",
			"default": "",
			"description": "The relative path to the DAGs folder on your Amazon S3 bucket. For example, <code>dags</code>. For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-folder.html\">Adding or updating DAGs</a>.",
			"routing": {
				"send": {
					"property": "DagS3Path",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Environment Class",
			"name": "EnvironmentClass",
			"type": "string",
			"default": "",
			"description": "The environment class type. Valid values: <code>mw1.small</code>, <code>mw1.medium</code>, <code>mw1.large</code>. For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/environment-class.html\">Amazon MWAA environment class</a>.",
			"routing": {
				"send": {
					"property": "EnvironmentClass",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Execution Role Arn",
			"name": "ExecutionRoleArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the execution role in IAM that allows MWAA to access Amazon Web Services resources in your environment. For example, <code>arn:aws:iam::123456789:role/my-execution-role</code>. For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-create-role.html\">Amazon MWAA Execution role</a>.",
			"routing": {
				"send": {
					"property": "ExecutionRoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Logging Configuration",
			"name": "LoggingConfiguration",
			"type": "json",
			"default": "{\n  \"DagProcessingLogs\": {\n    \"Enabled\": {},\n    \"LogLevel\": {}\n  },\n  \"SchedulerLogs\": {},\n  \"TaskLogs\": {},\n  \"WebserverLogs\": {},\n  \"WorkerLogs\": {}\n}",
			"description": "Defines the Apache Airflow log types to send to CloudWatch Logs.",
			"routing": {
				"send": {
					"property": "LoggingConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Max Workers",
			"name": "MaxWorkers",
			"type": "number",
			"default": 0,
			"description": "The maximum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. For example, <code>20</code>. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the one worker that is included with your environment, or the number you specify in <code>MinWorkers</code>.",
			"routing": {
				"send": {
					"property": "MaxWorkers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Min Workers",
			"name": "MinWorkers",
			"type": "number",
			"default": 0,
			"description": "The minimum number of workers that you want to run in your environment. MWAA scales the number of Apache Airflow workers up to the number you specify in the <code>MaxWorkers</code> field. When there are no more tasks running, and no more in the queue, MWAA disposes of the extra workers leaving the worker count you specify in the <code>MinWorkers</code> field. For example, <code>2</code>.",
			"routing": {
				"send": {
					"property": "MinWorkers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Network Configuration",
			"name": "NetworkConfiguration",
			"type": "json",
			"default": "{\n  \"SecurityGroupIds\": [\n    null\n  ]\n}",
			"description": "Defines the VPC networking components used to secure and enable network traffic between the Amazon Web Services resources for your environment. For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/networking-about.html\">About networking on Amazon MWAA</a>.",
			"routing": {
				"send": {
					"property": "NetworkConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Plugins S 3 Object Version",
			"name": "PluginsS3ObjectVersion",
			"type": "string",
			"default": "",
			"description": "The version of the plugins.zip file on your Amazon S3 bucket. You must specify a version each time a <code>plugins.zip</code> file is updated. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html\">How S3 Versioning works</a>.",
			"routing": {
				"send": {
					"property": "PluginsS3ObjectVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Plugins S 3 Path",
			"name": "PluginsS3Path",
			"type": "string",
			"default": "",
			"description": "The relative path to the <code>plugins.zip</code> file on your Amazon S3 bucket. For example, <code>plugins.zip</code>. If specified, then the plugins.zip version is required. For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-dag-import-plugins.html\">Installing custom plugins</a>.",
			"routing": {
				"send": {
					"property": "PluginsS3Path",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Requirements S 3 Object Version",
			"name": "RequirementsS3ObjectVersion",
			"type": "string",
			"default": "",
			"description": "The version of the requirements.txt file on your Amazon S3 bucket. You must specify a version each time a <code>requirements.txt</code> file is updated. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html\">How S3 Versioning works</a>.",
			"routing": {
				"send": {
					"property": "RequirementsS3ObjectVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Requirements S 3 Path",
			"name": "RequirementsS3Path",
			"type": "string",
			"default": "",
			"description": "The relative path to the <code>requirements.txt</code> file on your Amazon S3 bucket. For example, <code>requirements.txt</code>. If specified, then a file version is required. For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/working-dags-dependencies.html\">Installing Python dependencies</a>.",
			"routing": {
				"send": {
					"property": "RequirementsS3Path",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Schedulers",
			"name": "Schedulers",
			"type": "number",
			"default": 0,
			"description": "The number of Apache Airflow schedulers to run in your Amazon MWAA environment.",
			"routing": {
				"send": {
					"property": "Schedulers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Source Bucket Arn",
			"name": "SourceBucketArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the Amazon S3 bucket where your DAG code and supporting files are stored. For example, <code>arn:aws:s3:::my-airflow-bucket-unique-name</code>. For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/mwaa-s3-bucket.html\">Create an Amazon S3 bucket for Amazon MWAA</a>.",
			"routing": {
				"send": {
					"property": "SourceBucketArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Startup Script S 3 Object Version",
			"name": "StartupScriptS3ObjectVersion",
			"type": "string",
			"default": "",
			"description": "<p> The version of the startup shell script in your Amazon S3 bucket. You must specify the <a href=\"https://docs.aws.amazon.com/AmazonS3/latest/userguide/versioning-workflows.html\">version ID</a> that Amazon S3 assigns to the file every time you update the script. </p> <p> Version IDs are Unicode, UTF-8 encoded, URL-ready, opaque strings that are no more than 1,024 bytes long. The following is an example: </p> <p> <code>3sL4kqtJlcpXroDTDmJ+rmSpXd3dIbrHY+MTRCxf3vjVBH40Nr8X8gdRQBpUMLUo</code> </p> <p> For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html\">Using a startup script</a>. </p>",
			"routing": {
				"send": {
					"property": "StartupScriptS3ObjectVersion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Startup Script S 3 Path",
			"name": "StartupScriptS3Path",
			"type": "string",
			"default": "",
			"description": "<p>The relative path to the startup shell script in your Amazon S3 bucket. For example, <code>s3://mwaa-environment/startup.sh</code>.</p> <p> Amazon MWAA runs the script as your environment starts, and before running the Apache Airflow process. You can use this script to install dependencies, modify Apache Airflow configuration options, and set environment variables. For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/using-startup-script.html\">Using a startup script</a>. </p>",
			"routing": {
				"send": {
					"property": "StartupScriptS3Path",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Webserver Access Mode",
			"name": "WebserverAccessMode",
			"type": "options",
			"default": "PRIVATE_ONLY",
			"description": "The Apache Airflow <i>Web server</i> access mode. For more information, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/configuring-networking.html\">Apache Airflow access modes</a>.",
			"options": [
				{
					"name": "PRIVATE ONLY",
					"value": "PRIVATE_ONLY"
				},
				{
					"name": "PUBLIC ONLY",
					"value": "PUBLIC_ONLY"
				}
			],
			"routing": {
				"send": {
					"property": "WebserverAccessMode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Weekly Maintenance Window Start",
			"name": "WeeklyMaintenanceWindowStart",
			"type": "string",
			"default": "",
			"description": "The day and time of the week in Coordinated Universal Time (UTC) 24-hour standard time to start weekly maintenance updates of your environment in the following format: <code>DAY:HH:MM</code>. For example: <code>TUE:03:30</code>. You can specify a start time in 30 minute increments only.",
			"routing": {
				"send": {
					"property": "WeeklyMaintenanceWindowStart",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Environment"
					]
				}
			}
		},
		{
			"displayName": "POST /webtoken/{Name}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Web Login Token"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"required": true,
			"description": "The name of the Amazon MWAA environment. For example, <code>MyMWAAEnvironment</code>.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Web Login Token"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Web Login Token"
					]
				}
			}
		},
		{
			"displayName": "GET /environments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Environments"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "The maximum number of results to retrieve per page. For example, <code>5</code> environments per page.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Environments"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Retrieves the next page of the results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Environments"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Environments"
					]
				}
			}
		},
		{
			"displayName": "GET /tags/{ResourceArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the Amazon MWAA environment. For example, <code>arn:aws:airflow:us-east-1:123456789012:environment/MyMWAAEnvironment</code>.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /tags/{ResourceArn}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the Amazon MWAA environment. For example, <code>arn:aws:airflow:us-east-1:123456789012:environment/MyMWAAEnvironment</code>.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "{}",
			"description": "The key-value tag pairs you want to associate to your environment. For example, <code>\"Environment\": \"Staging\"</code>. For more information, see <a href=\"https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html\">Tagging Amazon Web Services resources</a>.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /metrics/environments/{EnvironmentName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Metrics"
					]
				}
			}
		},
		{
			"displayName": "Environment Name",
			"name": "EnvironmentName",
			"required": true,
			"description": " <b>Internal only</b>. The name of the environment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Metrics"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Metric Data",
			"name": "MetricData",
			"type": "json",
			"default": "[\n  {\n    \"Dimensions\": [\n      {\n        \"Name\": {},\n        \"Value\": {}\n      }\n    ],\n    \"MetricName\": {},\n    \"StatisticValues\": {},\n    \"Timestamp\": {},\n    \"Unit\": {},\n    \"Value\": {}\n  }\n]",
			"description": " <b>Internal only</b>. Publishes metrics to Amazon CloudWatch. To learn more about the metrics published to Amazon CloudWatch, see <a href=\"https://docs.aws.amazon.com/mwaa/latest/userguide/cw-metrics.html\">Amazon MWAA performance metrics in Amazon CloudWatch</a>.",
			"routing": {
				"send": {
					"property": "MetricData",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Metrics"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Publish Metrics"
					]
				}
			}
		},
		{
			"displayName": "DELETE /tags/{ResourceArn}#tagKeys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "ResourceArn",
			"required": true,
			"description": "The Amazon Resource Name (ARN) of the Amazon MWAA environment. For example, <code>arn:aws:airflow:us-east-1:123456789012:environment/MyMWAAEnvironment</code>.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Tag Keys",
			"name": "tagKeys",
			"required": true,
			"description": "The key-value tag pair you want to remove. For example, <code>\"Environment\": \"Staging\"</code>. ",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "tagKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
];
